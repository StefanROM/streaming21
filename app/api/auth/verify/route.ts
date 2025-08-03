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
      return NextResponse.json({ valid: false }, { status: 401 });
    }

    const { token } = await request.json();

    if (!token) {
      return NextResponse.json({ valid: false }, { status: 400 });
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

    // Verify the token
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);

    if (error || !user) {
      return NextResponse.json({ valid: false }, { status: 401 });
    }

    // Get user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', user.id)
      .single();

    return NextResponse.json({
      valid: true,
      user: {
        id: user.id,
        email: user.email,
        username: profile?.username || null,
      },
    });
  } catch (error) {
    console.error('Auth verification error:', error);
    return NextResponse.json({ valid: false }, { status: 500 });
  }
}
