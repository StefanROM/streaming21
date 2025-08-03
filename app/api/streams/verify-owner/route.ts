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
      return NextResponse.json({ isOwner: false }, { status: 401 });
    }

    const { streamKey, userId } = await request.json();

    if (!streamKey || !userId) {
      return NextResponse.json({ isOwner: false }, { status: 400 });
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

    // Check if user owns this stream key
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('stream_key', streamKey)
      .eq('id', userId)
      .single();

    if (error || !profile) {
      return NextResponse.json({ isOwner: false });
    }

    return NextResponse.json({ isOwner: true });
  } catch (error) {
    console.error('Verify owner error:', error);
    return NextResponse.json({ isOwner: false }, { status: 500 });
  }
}
