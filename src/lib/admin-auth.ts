import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const cookieName = 'community_admin_session';
const maxAge = 60 * 60 * 8;

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    'local-development-community-admin-secret'
  );
}

function sign(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex');
}

function isEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || 'mahlihep@gmail.com',
    password: process.env.ADMIN_PASSWORD || '1345@Mahlonlon@7',
  };
}

interface AdminSessionPayload {
  email: string;
  role: 'admin';
  userId?: string;
  accessToken?: string;
  createdAt: number;
}

export function createSessionToken(session: Omit<AdminSessionPayload, 'createdAt'>) {
  const payload = Buffer.from(
    JSON.stringify({ ...session, createdAt: Date.now() })
  ).toString('base64url');

  return `${payload}.${sign(payload)}`;
}

export async function readAdminSession() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature || !isEqual(signature, sign(payload))) return null;

  try {
    const session = JSON.parse(
      Buffer.from(payload, 'base64url').toString()
    ) as AdminSessionPayload;
    return session.role === 'admin' ? session : null;
  } catch {
    return null;
  }
}

export async function setAdminSession(
  session: Omit<AdminSessionPayload, 'createdAt'>
) {
  (await cookies()).set(cookieName, createSessionToken(session), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge,
    path: '/',
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(cookieName);
}

export async function requireAdmin() {
  const session = await readAdminSession();
  if (!session) redirect('/admin/login');
  return session;
}
