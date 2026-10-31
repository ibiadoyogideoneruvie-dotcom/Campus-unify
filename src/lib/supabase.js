import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('example-anon-key')
);

// Graceful client fallback: if valid credentials exist, create Supabase client; else null
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

if (!isSupabaseConfigured) {
  console.info(
    '%c[CampusUnify]%c Running in autonomous High-Fidelity Local State Mode with persistent Delta State seed database. To connect live Supabase cloud, set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env',
    'background: #3A86FF; color: white; padding: 2px 6px; border-radius: 4px; font-weight: bold;',
    'color: inherit;'
  );
}
