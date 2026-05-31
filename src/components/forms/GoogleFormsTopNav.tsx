'use client';

import React from 'react';
import { colors, spacing, borderRadius, shadows, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Settings, Eye, Share2, Menu } from 'lucide-react';

interface GoogleFormsTopNavProps {
  formTitle?: string;
  onTitleChange?: (title: string) => void;
  onPreview?: () => void;
  onSettings?: () => void;
  onPublish?: () => void;
  isEditable?: boolean;
}

export function GoogleFormsTopNav({
  formTitle = 'Untitled form',
  onTitleChange,
  onPreview,
  onSettings,
  onPublish,
  isEditable = true,
}: GoogleFormsTopNavProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [isEditingTitle, setIsEditingTitle] = React.useState(false);
  const [titleValue, setTitleValue] = React.useState(formTitle);

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    onTitleChange?.(titleValue);
  };

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: themeColors.card,
        borderBottom: `1px solid ${themeColors.border}`,
        boxShadow: shadows.sm,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${spacing[3]} ${spacing[6]}`,
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Left Section - Logo and Title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing[4],
            flex: 1,
          }}
        >
          {/* Form Icon */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: borderRadius.md,
              backgroundColor: colors.primary,
              color: '#FFFFFF',
              fontSize: '18px',
            }}
          >
            📋
          </div>

          {/* Title */}
          {isEditingTitle ? (
            <input
              type="text"
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleTitleSubmit();
              }}
              autoFocus
              style={{
                fontSize: typography.sizes.lg,
                fontWeight: typography.weights.semibold,
                color: themeColors.text.primary,
                backgroundColor: 'transparent',
                border: `1px solid ${colors.primary}`,
                borderRadius: borderRadius.sm,
                padding: `${spacing[2]} ${spacing[3]}`,
                fontFamily: typography.font,
                outline: 'none',
              }}
            />
          ) : (
            <div
              onClick={() => isEditable && setIsEditingTitle(true)}
              style={{
                fontSize: typography.sizes.lg,
                fontWeight: typography.weights.semibold,
                color: themeColors.text.primary,
                cursor: isEditable ? 'pointer' : 'default',
                padding: `${spacing[2]} ${spacing[3]}`,
              }}
            >
              {formTitle}
            </div>
          )}
        </div>

        {/* Right Section - Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing[2],
          }}
        >
          {/* Preview Button */}
          <button
            onClick={onPreview}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: spacing[2],
              padding: `${spacing[2]} ${spacing[4]}`,
              backgroundColor: 'transparent',
              border: `1px solid ${themeColors.border}`,
              borderRadius: borderRadius.md,
              color: themeColors.text.primary,
              cursor: 'pointer',
              fontSize: typography.sizes.sm,
              fontWeight: typography.weights.medium,
              transition: `all ${colors.primary} 200ms ease`,
              fontFamily: typography.font,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = themeColors.hover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Eye size={16} />
            <span>Preview</span>
          </button>

          {/* Settings Button */}
          <button
            onClick={onSettings}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: borderRadius.md,
              color: themeColors.text.secondary,
              cursor: 'pointer',
              transition: `all ${colors.primary} 200ms ease`,
              fontFamily: typography.font,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = themeColors.hover;
              e.currentTarget.style.color = themeColors.text.primary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = themeColors.text.secondary;
            }}
          >
            <Settings size={18} />
          </button>

          {/* Publish/Send Button */}
          <button
            onClick={onPublish}
            style={{
              padding: `${spacing[2]} ${spacing[6]}`,
              backgroundColor: colors.primary,
              border: 'none',
              borderRadius: borderRadius.md,
              color: '#FFFFFF',
              cursor: 'pointer',
              fontSize: typography.sizes.sm,
              fontWeight: typography.weights.medium,
              transition: `all ${colors.primary} 200ms ease`,
              fontFamily: typography.font,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.primaryHover;
              e.currentTarget.style.boxShadow = shadows.md;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.primary;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
