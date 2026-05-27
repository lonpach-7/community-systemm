'use client';

import React from 'react';
import { colors, spacing, borderRadius, shadows, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isFullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    isFullWidth = false,
    children,
    className,
    disabled,
    ...props
  }, ref) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);

    const baseStyles: React.CSSProperties = {
      fontFamily: 'inherit',
      borderRadius: borderRadius.md,
      border: 'none',
      cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
      transition: transitions.base,
      fontWeight: 600,
      minHeight: size === 'sm' ? '36px' : size === 'lg' ? '48px' : '42px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[2],
      width: isFullWidth ? '100%' : 'auto',
      opacity: disabled || isLoading ? 0.6 : 1,
    };

    const sizeStyles: React.CSSProperties = {
      sm: { padding: `${spacing[2]} ${spacing[3]}`, fontSize: '14px' },
      md: { padding: `${spacing[3]} ${spacing[4]}`, fontSize: '16px' },
      lg: { padding: `${spacing[4]} ${spacing[6]}`, fontSize: '16px' },
    }[size];

    const variantStyles: React.CSSProperties = {
      primary: {
        backgroundColor: colors.primary,
        color: 'white',
        boxShadow: shadows.sm,
      },
      secondary: {
        backgroundColor: '#F3F4F6',
        color: themeColors.text.primary,
        border: `1px solid ${themeColors.border}`,
      },
      ghost: {
        backgroundColor: 'transparent',
        color: colors.primary,
      },
      danger: {
        backgroundColor: colors.error,
        color: 'white',
      },
    }[variant];

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled && !isLoading) {
        const btn = e.currentTarget;
        if (variant === 'primary') {
          btn.style.backgroundColor = colors.primaryDark;
          btn.style.boxShadow = shadows.md;
        }
        if (variant === 'secondary') {
          btn.style.backgroundColor = '#E5E7EB';
        }
      }
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      const btn = e.currentTarget;
      btn.style.backgroundColor =
        variant === 'primary'
          ? colors.primary
          : variant === 'secondary'
            ? '#F3F4F6'
            : variant === 'danger'
              ? colors.error
              : 'transparent';
      btn.style.boxShadow = variant === 'primary' ? shadows.sm : 'none';
    };

    return (
      <button
        ref={ref}
        style={{
          ...baseStyles,
          ...sizeStyles,
          ...variantStyles,
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <span>â³</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
