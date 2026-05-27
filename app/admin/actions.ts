'use server';

import { redirect } from 'next/navigation';
import { clearAdminSession, setAdminSession } from '@/src/lib/admin-auth';
import { createSupabaseServerClient } from '@/src/lib/supabaseClient';

export interface LoginState {
  error?: string;
}

export async function loginAdmin(
  _state: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user || !data.session?.access_token) {
      return { error: 'Invalid admin email or password.' };
    }

    const authedSupabase = createSupabaseServerClient(
      data.session.access_token
    );
    const { data: profile, error: profileError } = await authedSupabase
      .from('users')
      .select('id, email, role')
      .eq('id', data.user.id)
      .single();

    if (profileError || profile?.role !== 'admin') {
      return { error: 'This account is not authorized for admin access.' };
    }

    await setAdminSession({
      email: data.user.email || email,
      role: 'admin',
      userId: data.user.id,
      accessToken: data.session.access_token,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message.includes('NEXT_PUBLIC_SUPABASE')
        ? 'Supabase environment variables are not configured.'
        : 'Unable to sign in right now.';
    return { error: message };
  }
  redirect('/admin/dashboard');
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect('/admin/login');
}
