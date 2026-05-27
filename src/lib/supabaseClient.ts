import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export type UserRole = 'admin' | 'user';

export interface DatabaseUser {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface ResponseRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  section: 'activity' | 'meeting';
  activity_type: string | null;
  meeting_type: string | null;
  community_info: Record<string, unknown>;
  form_data: Record<string, unknown>;
  files: Array<Record<string, unknown>>;
  created_at: string;
}

function requireSupabaseEnv() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  return { supabaseUrl, supabaseAnonKey };
}

export function createSupabaseClient(): SupabaseClient {
  const env = requireSupabaseEnv();
  return createClient(env.supabaseUrl, env.supabaseAnonKey);
}

export function createSupabaseServerClient(accessToken?: string): SupabaseClient {
  const env = requireSupabaseEnv();
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: accessToken
      ? {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      : undefined,
  });
}
