// Design System Constants - Google Forms Inspired

export const colors = {
  // Google Forms Primary Colors
  primary: '#673AB7', // Primary Purple
  primaryHover: '#5E35B1', // Primary Hover
  primaryLight: '#F3EFFF', // Light Purple Background
  primaryBorder: '#D1C4E9', // Accent Purple Border
  
  // Light theme (Google Forms style)
  light: {
    background: '#F8F9FA',
    card: '#FFFFFF',
    border: '#E0E0E0',
    text: {
      primary: '#202124',
      secondary: '#5F6368',
      tertiary: '#9CA3AF',
    },
    shadow: 'rgba(15, 23, 42, 0.08)',
    hover: '#F8F9FA',
    focus: 'rgba(103, 58, 183, 0.12)',
  },
  
  // Dark theme
  dark: {
    background: '#121212',
    card: '#1E1E1E',
    border: '#333333',
    text: {
      primary: '#E8EAED',
      secondary: '#9AA0A6',
      tertiary: '#70757A',
    },
    shadow: 'rgba(0, 0, 0, 0.4)',
    hover: '#262626',
    focus: 'rgba(103, 58, 183, 0.24)',
  },
  
  // Status
  success: '#34A853',
  error: '#EA4335',
  warning: '#FBBC04',
  info: '#673AB7',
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
  md: '12px',
  lg: '14px',
  xl: '16px',
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 2px 4px rgba(0, 0, 0, 0.08)',
  lg: '0 4px 6px rgba(0, 0, 0, 0.1)',
  xl: '0 8px 12px rgba(0, 0, 0, 0.12)',
  focus: '0 0 0 3px rgba(103, 58, 183, 0.14)',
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
