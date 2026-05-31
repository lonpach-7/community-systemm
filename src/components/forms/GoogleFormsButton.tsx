'use client';

import React from 'react';
import { colors, spacing, borderRadius, shadows, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { motion } from 'framer-motion';

interface GoogleFormsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const GoogleFormsButton = React.forwardRef<
  HTMLButtonElement,
  GoogleFormsButtonProps
>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);

    const sizeStyles = {
      sm: {
        padding: `${spacing[2]} ${spacing[4]}`,
        fontSize: typography.sizes.sm,
      },
      md: {
        padding: `${spacing[3]} ${spacing[6]}`,
        fontSize: typography.sizes.base,
      },
      lg: {
        padding: `${spacing[4]} ${spacing[8]}`,
        fontSize: typography.sizes.base,
      },
    };

    const variantStyles = {
      primary: {
        backgroundColor: colors.primary,
        color: '#FFFFFF',
        border: 'none',
      },
      secondary: {
        backgroundColor: colors.primaryLight,
        color: colors.primary,
        border: 'none',
      },
      outline: {
        backgroundColor: 'transparent',
        color: colors.primary,
        border: `1px solid ${colors.primary}`,
      },
      ghost: {
        backgroundColor: 'transparent',
        color: themeColors.text.primary,
        border: 'none',
      },
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: spacing[2],
          ...sizeStyles[size],
          ...variantStyles[variant],
          borderRadius: borderRadius.md,
          fontWeight: typography.weights.medium,
          fontFamily: typography.font,
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.6 : 1,
          transition: 'all 200ms ease',
          outline: 'none',
        }}
        onMouseEnter={(e) => {
          if (!loading && !props.disabled) {
            if (variant === 'primary') {
              e.currentTarget.style.backgroundColor = colors.primaryHover;
              e.currentTarget.style.boxShadow = shadows.md;
            } else if (variant === 'secondary') {
              e.currentTarget.style.backgroundColor = colors.primaryBorder;
            }
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = colors.primary;
            e.currentTarget.style.boxShadow = 'none';
          } else if (variant === 'secondary') {
            e.currentTarget.style.backgroundColor = colors.primaryLight;
          }
        }}
        disabled={loading || props.disabled}
        {...props}
      >
        {icon && <span>{icon}</span>}
        {children}
      </motion.button>
    );
  }
);

GoogleFormsButton.displayName = 'GoogleFormsButton';
