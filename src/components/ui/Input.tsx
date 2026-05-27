'use client';

import React from 'react';
import { colors, spacing, borderRadius, shadows, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  helpText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, helpText, className, ...props }, ref) => {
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
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            ref={ref}
            style={{
              width: '100%',
              padding: `${spacing[3]} ${icon ? spacing[3] : spacing[3]} ${spacing[3]} ${spacing[3]}`,
              paddingLeft: icon ? spacing[10] : spacing[3],
              fontSize: '15px',
              border: `1px solid ${error ? colors.error : themeColors.border}`,
              borderRadius: borderRadius.sm,
              backgroundColor: themeColors.card,
              color: themeColors.text.primary,
              transition: transitions.base,
              outline: 'none',
              fontFamily: 'inherit',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = error ? colors.error : colors.primary;
              e.currentTarget.style.boxShadow = shadows.focus;
              e.currentTarget.style.backgroundColor = '#FFFFFF';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = error ? colors.error : themeColors.border;
              e.currentTarget.style.boxShadow = 'none';
            }}
            {...props}
          />
          {icon && (
            <span
              style={{
                position: 'absolute',
                left: spacing[3],
                display: 'flex',
                alignItems: 'center',
                color: themeColors.text.tertiary,
              }}
            >
              {icon}
            </span>
          )}
        </div>
        {error && (
          <p
            style={{
              marginTop: spacing[1],
              fontSize: '13px',
              color: colors.error,
            }}
          >
            {error}
          </p>
        )}
        {helpText && !error && (
          <p
            style={{
              marginTop: spacing[1],
              fontSize: '13px',
              color: themeColors.text.tertiary,
            }}
          >
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
