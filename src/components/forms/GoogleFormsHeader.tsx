'use client';

import React from 'react';
import { colors, spacing, borderRadius, shadows, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface GoogleFormsHeaderProps {
  title?: string;
  description?: string;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  isEditable?: boolean;
}

export function GoogleFormsHeader({
  title = 'Form Title',
  description = 'Add form description',
  onTitleChange,
  onDescriptionChange,
  isEditable = true,
}: GoogleFormsHeaderProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [titleValue, setTitleValue] = React.useState(title);
  const [descValue, setDescValue] = React.useState(description);

  const handleTitleBlur = () => {
    onTitleChange?.(titleValue);
  };

  const handleDescBlur = () => {
    onDescriptionChange?.(descValue);
  };

  return (
    <div
      style={{
        backgroundColor: themeColors.card,
        borderRadius: borderRadius.lg,
        padding: `${spacing[8]} ${spacing[6]}`,
        marginBottom: spacing[8],
        borderTop: `4px solid ${colors.primary}`,
        boxShadow: shadows.md,
        textAlign: 'center',
      }}
    >
      {/* Title */}
      <textarea
        value={titleValue}
        onChange={(e) => setTitleValue(e.target.value)}
        onBlur={handleTitleBlur}
        disabled={!isEditable}
        placeholder="Form Title"
        style={{
          width: '100%',
          fontSize: typography.sizes['3xl'],
          fontWeight: typography.weights.bold,
          color: themeColors.text.primary,
          backgroundColor: 'transparent',
          border: 'none',
          outline: 'none',
          resize: 'none',
          fontFamily: typography.font,
          marginBottom: spacing[4],
          cursor: isEditable ? 'text' : 'default',
          overflow: 'hidden',
        }}
        rows={2}
      />

      {/* Description */}
      <textarea
        value={descValue}
        onChange={(e) => setDescValue(e.target.value)}
        onBlur={handleDescBlur}
        disabled={!isEditable}
        placeholder="Form Description"
        style={{
          width: '100%',
          fontSize: typography.sizes.base,
          color: themeColors.text.secondary,
          backgroundColor: 'transparent',
          border: 'none',
          outline: 'none',
          resize: 'none',
          fontFamily: typography.font,
          cursor: isEditable ? 'text' : 'default',
          overflow: 'hidden',
        }}
        rows={2}
      />
    </div>
  );
}
