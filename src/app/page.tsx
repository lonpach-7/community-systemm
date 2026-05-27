'use client';

import React from 'react';
import { BarChart3, ClipboardList, Palette, Zap } from 'lucide-react';
import { colors, spacing, borderRadius, shadows, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

export default function HomePage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  return (
    <div
      style={{
        backgroundColor: themeColors.background,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Navigation */}
      <nav
        style={{
          padding: `${spacing[4]} ${spacing[6]}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: themeColors.card,
          borderBottom: `1px solid ${themeColors.border}`,
        }}
      >
        <div
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: colors.primary,
            display: 'flex',
            alignItems: 'center',
            gap: spacing[2],
          }}
        >
          <ClipboardList size={24} aria-hidden="true" />
          FormFlow
        </div>
        <div style={{ display: 'flex', gap: spacing[4] }}>
          <a
            href="/form"
            style={{
              padding: `${spacing[2]} ${spacing[4]}`,
              backgroundColor: colors.primaryLight,
              color: colors.primary,
              borderRadius: borderRadius.md,
              textDecoration: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              transition: transitions.base,
            }}
          >
            Public Form
          </a>
          <a
            href="/admin/login"
            style={{
              padding: `${spacing[2]} ${spacing[4]}`,
              backgroundColor: colors.primary,
              color: 'white',
              borderRadius: borderRadius.md,
              textDecoration: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              transition: transitions.base,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = shadows.md;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Admin Login
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: spacing[8],
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '800px' }}>
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: themeColors.text.primary,
              margin: 0,
              marginBottom: spacing[4],
              lineHeight: 1.2,
            }}
          >
            Community Questionnaire System
          </h1>
          <p
            style={{
              fontSize: '20px',
              color: themeColors.text.secondary,
              margin: 0,
              marginBottom: spacing[6],
              lineHeight: 1.6,
            }}
          >
            Public community members can submit activity reports, plans, and meeting records while admins review responses and analytics securely.
          </p>
          <div style={{ display: 'flex', gap: spacing[4], justifyContent: 'center' }}>
            <a
              href="/form"
              style={{
                padding: `${spacing[3]} ${spacing[8]}`,
                backgroundColor: colors.primary,
                color: 'white',
                borderRadius: borderRadius.md,
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '16px',
                transition: transitions.base,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = shadows.lg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = shadows.md;
              }}
            >
              Open Public Form
            </a>
            <button
              style={{
                padding: `${spacing[3]} ${spacing[8]}`,
                backgroundColor: 'transparent',
                color: colors.primary,
                border: `2px solid ${colors.primary}`,
                borderRadius: borderRadius.md,
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '16px',
                transition: transitions.base,
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryLight;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              Learn More
            </button>
          </div>

          {/* Features */}
          <div
            style={{
              marginTop: spacing[16],
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: spacing[6],
            }}
          >
            {[
              { Icon: Zap, title: 'Fast', description: 'Create forms in minutes' },
              { Icon: Palette, title: 'Beautiful', description: 'Modern, polished design' },
              { Icon: BarChart3, title: 'Powerful', description: 'Advanced analytics' },
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: themeColors.card,
                  borderRadius: borderRadius.md,
                  padding: spacing[6],
                  border: `1px solid ${themeColors.border}`,
                }}
              >
                <div style={{ color: colors.primary, marginBottom: spacing[2] }}>
                  <feature.Icon size={32} aria-hidden="true" />
                </div>
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: themeColors.text.primary,
                    margin: 0,
                    marginBottom: spacing[2],
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: themeColors.text.secondary,
                    margin: 0,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          padding: spacing[6],
          backgroundColor: themeColors.card,
          borderTop: `1px solid ${themeColors.border}`,
          textAlign: 'center',
          color: themeColors.text.tertiary,
          fontSize: '14px',
        }}
      >
        {'\u00a9'} 2024 FormFlow. All rights reserved.
      </footer>
    </div>
  );
}
