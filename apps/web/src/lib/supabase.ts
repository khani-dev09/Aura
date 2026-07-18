import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Local-first mode works without these; cloud sync (Phase B) requires them.
  console.warn('[aura] Supabase env vars missing — running in local-only mode.');
}

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
