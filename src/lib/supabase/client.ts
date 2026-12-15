import { createClient as createSupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY environment variables.'
  );
}

/** Create a typed browser Supabase client instance. */
export function createClient() {
  return createSupabaseClient<Database>(supabaseUrl, supabasePublishableKey);
}

export const supabase = createClient();
