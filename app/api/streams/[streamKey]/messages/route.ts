import { NextRequest, NextResponse } from 'next/server';
import { createCustomServerClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { supabaseConfig } from '@/lib/supabase/config';
import type { CookieOptions } from '@supabase/ssr';

function getSupabaseClient() {
  return createCustomServerClient(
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
}

export async function GET(
  request: NextRequest,
  { params }: { params: { streamKey: string } }
) {
  try {
    const internalSecret = request.headers.get('x-internal-secret');
    if (internalSecret !== process.env.INTERNAL_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = getSupabaseClient();

    const { data: stream } = await supabase
      .from('streams')
      .select('id')
      .eq('is_active', true)
      .single();

    if (!stream) {
      return NextResponse.json({ messages: [] });
    }

    const { data: messages, error } = await supabase
      .from('chat_messages')
      .select(`
        id,
        content,
        created_at,
        user_id,
        profiles (
          username,
          avatar_url
        )
      `)
      .eq('stream_id', stream.id)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Messages fetch error:', error);
      return NextResponse.json({ messages: [] });
    }

const formattedMessages = messages?.map((msg) => {
  const profile = msg.profiles as unknown as { username: string; avatar_url: string };

  return {
    id: msg.id,
    content: msg.content,
    userId: msg.user_id,
    username: profile?.username || 'Anonymous',
    avatar: profile?.avatar_url,
    timestamp: msg.created_at,
  };
}).reverse() || [];

    return NextResponse.json({ messages: formattedMessages });
  } catch (error) {
    console.error('Get messages error:', error);
    return NextResponse.json({ messages: [] });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { streamKey: string } }
) {
  try {
    const internalSecret = request.headers.get('x-internal-secret');
    if (internalSecret !== process.env.INTERNAL_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const message = await request.json();
    const supabase = getSupabaseClient();

    const { data: profile } = await supabase
      .from('profiles')
      .select('id')
      .eq('stream_key', params.streamKey)
      .single();

    if (!profile) {
      return NextResponse.json({ error: 'Stream not found' }, { status: 404 });
    }

    const { data: stream } = await supabase
      .from('streams')
      .select('id')
      .eq('user_id', profile.id)
      .eq('is_active', true)
      .single();

    if (!stream) {
      return NextResponse.json({ error: 'No active stream' }, { status: 404 });
    }

    const { error } = await supabase
      .from('chat_messages')
      .insert({
        stream_id: stream.id,
        user_id: message.userId,
        content: message.content,
      });

    if (error) {
      console.error('Message save error:', error);
      return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Post message error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
