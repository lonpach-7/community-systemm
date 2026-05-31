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
        padding: '16px',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          padding: 'clamp(20px, 5vw, 28px)',
        }}
      >
        <h1 style={{ 
          fontSize: 'clamp(24px, 6vw, 28px)', 
          marginBottom: 8,
          lineHeight: 1.3,
        }}>
          Admin login
        </h1>
        <p style={{ color: '#6b7280', marginBottom: 22, fontSize: '14px' }}>
          Public users do not need accounts. This area is for administrators only.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
