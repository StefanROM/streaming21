import { NextRequest, NextResponse } from 'next/server';
import { createCustomServerClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { supabaseConfig } from '@/lib/supabase/config';
import type { CookieOptions } from '@supabase/ssr';

export async function POST(request: NextRequest) {
  try {
    // Verify internal API secret
    const internalSecret = request.headers.get('x-internal-secret');
    if (internalSecret !== process.env.INTERNAL_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { streamKey, status, userId } = await request.json();

    if (!streamKey || !status || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = createCustomServerClient(
      supabaseConfig.url,
      supabaseConfig.anonKey,
      {
        cookies: {
          async get(name: string) {
            return (await cookies()).get(name)?.value;
          },
          async set(name: string, value: string, options: CookieOptions) {
            (await cookies()).set({ name, value, ...options });
          },
          async remove(name: string, options: CookieOptions) {
            (await cookies()).set({ name, value: '', ...options });
          },
        },
      }
    );

    // Update user's live status
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ is_live: status === 'live' })
      .eq('id', userId);

    if (profileError) {
      console.error('Profile update error:', profileError);
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }

    if (status === 'live') {
      // Create new stream record
      const { data: stream, error: streamError } = await supabase
        .from('streams')
        .insert({
          user_id: userId,
          is_active: true,
        })
        .select()
        .single();

      if (streamError) {
        console.error('Stream creation error:', streamError);
        return NextResponse.json({ error: 'Failed to create stream' }, { status: 500 });
      }

      return NextResponse.json({ success: true, streamId: stream.id });
    } else {
      // End active streams
      const { error: streamError } = await supabase
        .from('streams')
        .update({
          is_active: false,
          ended_at: new Date().toISOString(),
        })
        .eq('user_id', userId)
        .eq('is_active', true);

      if (streamError) {
        console.error('Stream update error:', streamError);
        return NextResponse.json({ error: 'Failed to update stream' }, { status: 500 });
      }

      return NextResponse.json({ success: true });
    }
  } catch (error) {
    console.error('Stream status error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
