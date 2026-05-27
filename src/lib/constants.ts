// Design System Constants

export const colors = {
  // Primary
  primary: '#2563EB',
  primaryLight: '#EFF6FF',
  primaryDark: '#1E40AF',
  
  // Light theme
  light: {
    background: '#F9FAFB',
    card: '#FFFFFF',
    border: '#E5E7EB',
    text: {
      primary: '#111827',
      secondary: '#6B7280',
      tertiary: '#9CA3AF',
    },
    shadow: 'rgba(15, 23, 42, 0.08)',
    hover: '#F3F4F6',
    focus: 'rgba(37, 99, 235, 0.12)',
  },
  
  // Dark theme
  dark: {
    background: '#0F172A',
    card: '#111827',
    border: '#243244',
    text: {
      primary: '#E5E7EB',
      secondary: '#D1D5DB',
      tertiary: '#9CA3AF',
    },
    shadow: 'rgba(0, 0, 0, 0.4)',
    hover: '#1F2937',
    focus: 'rgba(37, 99, 235, 0.24)',
  },
  
  // Status
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#2563EB',
  sidebar: '#111827',
  sidebarAlt: '#0F172A',
};

export const spacing = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  12: '48px',
  16: '64px',
};

export const borderRadius = {
  sm: '8px',
  md: '10px',
  lg: '12px',
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 6px 16px -12px rgba(15, 23, 42, 0.35)',
  lg: '0 14px 28px -22px rgba(15, 23, 42, 0.45)',
  xl: '0 24px 48px -32px rgba(15, 23, 42, 0.55)',
  focus: '0 0 0 3px rgba(37, 99, 235, 0.14)',
};

export const typography = {
  font: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  sizes: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
  },
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const transitions = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
};

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1010,
  fixed: 1020,
  backdrop: 1030,
  offcanvas: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};
