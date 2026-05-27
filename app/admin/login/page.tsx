import { redirect } from 'next/navigation';
import { readAdminSession } from '@/src/lib/admin-auth';
import { LoginForm } from './LoginForm';

export default async function AdminLoginPage() {
  if (await readAdminSession()) redirect('/admin/dashboard');

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#f7f8fb',
        padding: 24,
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          padding: 28,
        }}
      >
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Admin login</h1>
        <p style={{ color: '#6b7280', marginBottom: 22 }}>
          Public users do not need accounts. This area is for administrators only.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
