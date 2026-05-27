'use server';

import { redirect } from 'next/navigation';
import { clearAdminSession, setAdminSession, getAdminCredentials } from '@/src/lib/admin-auth';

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
    const adminCreds = getAdminCredentials();

    if (email !== adminCreds.email.toLowerCase() || password !== adminCreds.password) {
      return { error: 'Invalid admin email or password.' };
    }

    await setAdminSession({
      email: adminCreds.email,
      role: 'admin',
    });
  } catch (error) {
    return { error: 'Unable to sign in right now.' };
  }
  redirect('/admin/dashboard');
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect('/admin/login');
}
