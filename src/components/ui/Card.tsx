'use client';

import React from 'react';
import { spacing, borderRadius, shadows, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, hoverable = false, interactive = false, style, ...props }, ref) => {
    const { isDark } = useTheme();
    const themeColors = getThemeColors(isDark);

    const baseStyles: React.CSSProperties = {
      backgroundColor: themeColors.card,
      borderRadius: borderRadius.md,
      border: `1px solid ${themeColors.border}`,
      boxShadow: shadows.sm,
      transition: transitions.base,
      cursor: interactive ? 'pointer' : 'default',
      ...style,
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
      if (hoverable) {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = shadows.md;
        e.currentTarget.style.borderColor = '#BFDBFE';
      }
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      if (hoverable) {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = shadows.sm;
        e.currentTarget.style.borderColor = themeColors.border;
      }
    };

    return (
      <div
        ref={ref}
        style={baseStyles}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// Card sub-components
export function CardHeader({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      style={{
        padding: spacing[4],
        borderBottom: `1px solid #E5E7EB`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardBody({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      style={{
        padding: spacing[4],
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({ children, style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  return (
    <div
      style={{
        padding: spacing[4],
        borderTop: `1px solid ${themeColors.border}`,
        display: 'flex',
        gap: spacing[3],
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
