'use client';

import React from 'react';
import { colors, spacing, borderRadius, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface GoogleFormsSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  isRequired?: boolean;
  options?: Array<{ value: string; label: string }>;
}

export const GoogleFormsSelect = React.forwardRef<
  HTMLSelectElement,
  GoogleFormsSelectProps
>(
  (
    {
      label,
      error,
      helpText,
      required,
      isRequired,
      options = [],
      className,
      ...props
    },
    ref
  ) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);
    const isReq = required || isRequired;

    return (
      <div style={{ width: '100%', marginBottom: spacing[4] }}>
        {label && (
          <label
            style={{
              display: 'block',
              marginBottom: spacing[2],
              fontSize: typography.sizes.sm,
              fontWeight: typography.weights.medium,
              color: themeColors.text.primary,
            }}
          >
            {label}
            {isReq && <span style={{ color: colors.error }}>*</span>}
          </label>
        )}
        <div style={{ position: 'relative' }}>
          <select
            ref={ref}
            style={{
              width: '100%',
              padding: `${spacing[3]} ${spacing[4]}`,
              paddingRight: spacing[10],
              fontSize: typography.sizes.base,
              border: `1px solid ${error ? colors.error : themeColors.border}`,
              borderRadius: borderRadius.md,
              backgroundColor: themeColors.card,
              color: themeColors.text.primary,
              transition: 'all 200ms ease',
              outline: 'none',
              fontFamily: typography.font,
              appearance: 'none',
              cursor: 'pointer',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = error
                ? colors.error
                : colors.primary;
              e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.primaryLight}`;
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = error
                ? colors.error
                : themeColors.border;
              e.currentTarget.style.boxShadow = 'none';
            }}
            {...props}
          >
            <option value="">Select an option</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div
            style={{
              position: 'absolute',
              right: spacing[3],
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              color: themeColors.text.secondary,
            }}
          >
            <ChevronDown size={18} />
          </div>
        </div>
        {error && (
          <p style={{ marginTop: spacing[1], fontSize: typography.sizes.xs, color: colors.error }}>
            {error}
          </p>
        )}
        {helpText && (
          <p
            style={{
              marginTop: spacing[1],
              fontSize: typography.sizes.xs,
              color: themeColors.text.secondary,
            }}
          >
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

GoogleFormsSelect.displayName = 'GoogleFormsSelect';
