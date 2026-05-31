'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  TableProperties,
  Menu,
  X,
} from 'lucide-react';
import {
  spacing,
  borderRadius,
  colors,
  shadows,
  transitions,
} from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'forms', label: 'My Forms', Icon: FileText },
  { id: 'templates', label: 'Templates', Icon: ClipboardList },
  { id: 'responses', label: 'Responses', Icon: TableProperties },
  { id: 'analytics', label: 'Analytics', Icon: BarChart3 },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function Sidebar({
  activeItem = 'dashboard',
  onItemClick,
  isMobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="app-sidebar-overlay mobile-open"
          onClick={onMobileClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
          }}
        />
      )}
      
      {/* Sidebar */}
      <div
        className={`app-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
        style={{
          width: '240px',
          backgroundColor: colors.sidebar,
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          padding: spacing[4],
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[2],
          position: 'fixed',
          left: 0,
          top: '64px',
          height: 'calc(100vh - 64px)',
          overflowY: 'auto',
        }}
      >
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onItemClick?.(item.id);
              onMobileClose?.();
            }}
            style={{
              padding: `${spacing[3]} ${spacing[3]}`,
              backgroundColor:
                activeItem === item.id
                  ? 'rgba(37, 99, 235, 0.16)'
                  : 'transparent',
              color:
                activeItem === item.id
                  ? '#FFFFFF'
                  : '#D1D5DB',
              border: 'none',
              borderRadius: borderRadius.sm,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: spacing[3],
              fontSize: '14px',
              fontWeight: activeItem === item.id ? 600 : 500,
              transition: transitions.base,
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              if (activeItem !== item.id) {
                e.currentTarget.style.backgroundColor =
                  'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.color = '#FFFFFF';
              }
            }}
            onMouseLeave={(e) => {
              if (activeItem !== item.id) {
                e.currentTarget.style.backgroundColor =
                  'transparent';
                e.currentTarget.style.color = '#D1D5DB';
              }
            }}
          >
            <item.Icon size={18} aria-hidden="true" />
            <span style={{ whiteSpace: 'nowrap' }}>{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

interface TopBarProps {
  onCreateForm?: () => void;
  onMobileMenuToggle?: () => void;
}

export function TopBar({
  onCreateForm,
  onMobileMenuToggle,
}: TopBarProps) {
  const { isDark, toggleTheme } = useTheme();
  const themeColors = getThemeColors(isDark);

  return (
    <div
      className="app-topbar"
      style={{
        height: '64px',
        backgroundColor: themeColors.card,
        borderBottom: `1px solid ${themeColors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `0 ${spacing[4]}`,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: shadows.sm,
        gap: spacing[4],
      }}
    >
      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-button"
        onClick={onMobileMenuToggle}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: spacing[2],
          color: themeColors.text.primary,
        }}
        aria-label="Toggle menu"
      >
        <Menu size={24} aria-hidden="true" />
      </button>

      {/* Left - Logo */}
      <div
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: colors.primary,
          display: 'flex',
          alignItems: 'center',
          gap: spacing[2],
          minWidth: 'max-content',
        }}
      >
        <ClipboardList size={24} aria-hidden="true" />
        <span style={{ display: 'inline', whiteSpace: 'nowrap' }}>FormFlow</span>
      </div>

      {/* Center - Search */}
      <div
        className="app-topbar-search"
        style={{
          flex: 1,
          maxWidth: '400px',
          position: 'relative',
          display: 'none',
        }}
      >
        <Search
          size={16}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: spacing[3],
            top: '50%',
            transform: 'translateY(-50%)',
            color: themeColors.text.tertiary,
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Search forms..."
          style={{
            width: '100%',
            padding: `${spacing[2]} ${spacing[3]} ${spacing[2]} ${spacing[9]}`,
            borderRadius: borderRadius.md,
            border: `1px solid ${themeColors.border}`,
            backgroundColor: '#F9FAFB',
            fontSize: '14px',
            color: themeColors.text.primary,
            fontFamily: 'inherit',
          }}
        />
      </div>

      {/* Right - Actions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: spacing[3],
          marginLeft: 'auto',
        }}
      >
        {onCreateForm && (
          <button
            onClick={onCreateForm}
            style={{
              padding: `${spacing[2]} ${spacing[4]}`,
              backgroundColor: colors.primary,
              color: 'white',
              border: 'none',
              borderRadius: borderRadius.sm,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
              transition: transitions.base,
              fontFamily: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              gap: spacing[2],
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.primaryDark;
              e.currentTarget.style.boxShadow = shadows.sm;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.primary;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Plus size={16} aria-hidden="true" />
            <span style={{ display: 'inline' }}>New</span>
          </button>
        )}

        <button
          onClick={toggleTheme}
          style={{
            padding: spacing[2],
            backgroundColor: themeColors.hover,
            border: `1px solid ${themeColors.border}`,
            borderRadius: borderRadius.sm,
            cursor: 'pointer',
            fontSize: '14px',
            fontFamily: 'inherit',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? (
            <Sun size={18} aria-hidden="true" />
          ) : (
            <Moon size={18} aria-hidden="true" />
          )}
        </button>

        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: colors.primary,
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          F
        </div>
      </div>
    </div>
  );
}
