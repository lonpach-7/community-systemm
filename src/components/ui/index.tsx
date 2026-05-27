'use client';

import React from 'react';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, style, ...props }, ref) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);

    return (
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: spacing[2],
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <input
          ref={ref}
          type="checkbox"
          style={{
            width: '20px',
            height: '20px',
            cursor: 'pointer',
            accentColor: colors.primary,
          }}
          {...props}
        />
        {label && (
          <span style={{ color: themeColors.text.primary, fontSize: '14px' }}>
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}

export function Badge({ children, variant = 'primary' }: BadgeProps) {
  const { isDark } = useTheme();

  const variants = {
    primary: { bg: colors.primaryLight, text: colors.primary },
    success: { bg: '#D1FAE5', text: colors.success },
    warning: { bg: '#FEF3C7', text: colors.warning },
    error: { bg: '#FEE2E2', text: colors.error },
    info: { bg: '#DBEAFE', text: colors.info },
  };

  const variant_styles = variants[variant];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: `${spacing[1]} ${spacing[2]}`,
        backgroundColor: variant_styles.bg,
        color: variant_styles.text,
        borderRadius: borderRadius.full,
        fontSize: '12px',
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}

interface TabsProps {
  tabs: Array<{ label: string; value: string; content: React.ReactNode }>;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export function Tabs({ tabs, defaultValue, onChange }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(defaultValue || tabs[0]?.value);
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    onChange?.(value);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          borderBottom: `1px solid ${themeColors.border}`,
          gap: spacing[4],
        }}
      >
        {tabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => handleTabChange(tab.value)}
            style={{
              padding: `${spacing[3]} 0`,
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.value ? `2px solid ${colors.primary}` : 'none',
              color: activeTab === tab.value ? colors.primary : themeColors.text.secondary,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: activeTab === tab.value ? 600 : 500,
              transition: 'all 200ms ease-in-out',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ marginTop: spacing[4] }}>
        {tabs.find(t => t.value === activeTab)?.content}
      </div>
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Array<{ value: string; label: string }>;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, ...props }, ref) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);

    return (
      <div style={{ width: '100%' }}>
        {label && (
          <label
            style={{
              display: 'block',
              marginBottom: spacing[2],
              fontSize: '14px',
              fontWeight: 500,
              color: themeColors.text.primary,
            }}
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          style={{
            width: '100%',
            padding: `${spacing[3]} ${spacing[3]}`,
            fontSize: '16px',
            border: `1px solid ${error ? colors.error : themeColors.border}`,
            borderRadius: borderRadius.md,
            backgroundColor: themeColors.card,
            color: themeColors.text.primary,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

Select.displayName = 'Select';
