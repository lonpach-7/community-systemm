import Link from 'next/link';
import { ReactNode } from 'react';
import { logoutAdmin } from '@/app/admin/actions';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/responses', label: 'Responses' },
  { href: '/admin/analytics', label: 'Analytics' },
  { href: '/admin/export', label: 'Export' },
];

export function AdminShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main style={{ minHeight: '100vh', background: '#f9fafb', color: '#111827' }}>
      <header
        style={{
          height: 64,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          background: '#111827',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Link href="/admin/dashboard" style={{ fontWeight: 800, color: '#ffffff' }}>
          Community Admin
        </Link>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                padding: '8px 10px',
                borderRadius: 8,
                color: '#d1d5db',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {item.label}
            </Link>
          ))}
          <form action={logoutAdmin}>
            <button
              type="submit"
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid rgba(255, 255, 255, 0.14)',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontWeight: 700,
              }}
            >
              Sign out
            </button>
          </form>
        </nav>
      </header>

      <section style={{ maxWidth: 1180, margin: '0 auto', padding: 24 }}>
        <h1 style={{ fontSize: 28, marginBottom: 18, lineHeight: 1.2 }}>{title}</h1>
        {children}
      </section>
    </main>
  );
}

export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail?: string;
}) {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: 18,
        minHeight: 112,
        boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
      }}
    >
      <p style={{ color: '#6b7280', fontSize: 13, fontWeight: 700 }}>{label}</p>
      <p style={{ color: '#2563eb', fontSize: 32, fontWeight: 800, marginTop: 8 }}>
        {value}
      </p>
      {detail && <p style={{ color: '#6b7280', fontSize: 13, marginTop: 8 }}>{detail}</p>}
    </div>
  );
}
