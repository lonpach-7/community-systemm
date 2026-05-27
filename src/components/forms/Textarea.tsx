'use client';

import React from 'react';
import { spacing, borderRadius, transitions, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helpText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helpText, className, ...props }, ref) => {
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
            {props.required && <span style={{ color: colors.error }}> *</span>}
          </label>
        )}
        <textarea
          ref={ref}
          style={{
            width: '100%',
            padding: `${spacing[3]} ${spacing[3]}`,
            fontSize: '15px',
            border: `1px solid ${error ? colors.error : themeColors.border}`,
            borderRadius: borderRadius.sm,
            backgroundColor: themeColors.card,
            color: themeColors.text.primary,
            transition: transitions.base,
            outline: 'none',
            fontFamily: 'inherit',
            minHeight: '120px',
            resize: 'vertical',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = error ? colors.error : colors.primary;
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.14)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? colors.error : themeColors.border;
            e.currentTarget.style.boxShadow = 'none';
          }}
          {...props}
        />
        {error && (
          <span
            style={{
              display: 'block',
              marginTop: spacing[1],
              fontSize: '14px',
              color: colors.error,
            }}
          >
            {error}
          </span>
        )}
        {helpText && !error && (
          <span
            style={{
              display: 'block',
              marginTop: spacing[1],
              fontSize: '14px',
              color: themeColors.text.tertiary,
            }}
          >
            {helpText}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
