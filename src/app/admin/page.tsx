'use client';

import React from 'react';
import { spacing } from '@/lib/constants';
import { TopBar, Sidebar } from '@/components/layout/Sidebar';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

export default function AdminPage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [activeItem, setActiveItem] = React.useState('admin');

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />

      <div
        style={{
          flex: 1,
          marginLeft: '260px',
          backgroundColor: themeColors.background,
          minHeight: '100vh',
        }}
      >
        <TopBar />

        <div style={{ padding: spacing[8], marginTop: spacing[4] }}>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: themeColors.text.primary,
              margin: 0,
            }}
          >
            ðŸ” Admin Panel
          </h2>
          <p
            style={{
              color: themeColors.text.tertiary,
              marginTop: spacing[4],
            }}
          >
            Admin features coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
