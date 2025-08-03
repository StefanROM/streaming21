export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  vpsUrl: process.env.NEXT_PUBLIC_VPS_URL || 'http://YOUR_VPS_IP',
  rtmpUrl: process.env.NEXT_PUBLIC_RTMP_URL || 'rtmp://YOUR_VPS_IP/live/',
};