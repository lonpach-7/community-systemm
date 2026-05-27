'use client';

import { useActionState } from 'react';
import { loginAdmin, LoginState } from '../actions';

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    loginAdmin,
    {}
  );

  return (
    <form action={action} style={{ display: 'grid', gap: 14 }}>
      <label style={{ display: 'grid', gap: 6 }}>
        <span style={{ fontWeight: 700 }}>Admin email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="admin@your-org.org"
          style={{
            padding: 12,
            borderRadius: 6,
            border: '1px solid #d1d5db',
          }}
        />
      </label>
      <label style={{ display: 'grid', gap: 6 }}>
        <span style={{ fontWeight: 700 }}>Password</span>
        <input
          name="password"
          type="password"
          required
          placeholder="Enter your password"
          style={{
            padding: 12,
            borderRadius: 6,
            border: '1px solid #d1d5db',
          }}
        />
      </label>
      {state.error && <p style={{ color: '#dc2626' }}>{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        style={{
          padding: 12,
          borderRadius: 6,
          background: '#2563eb',
          color: '#ffffff',
          fontWeight: 800,
          opacity: pending ? 0.7 : 1,
        }}
      >
        {pending ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
