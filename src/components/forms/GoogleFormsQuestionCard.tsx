'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { colors, spacing, borderRadius, shadows, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Copy, Trash2, GripVertical } from 'lucide-react';

interface GoogleFormsQuestionCardProps {
  id?: string;
  title?: string;
  questionNumber?: number;
  isActive?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  children?: React.ReactNode;
  isDragging?: boolean;
  dragHandleProps?: any;
}

export function GoogleFormsQuestionCard({
  id,
  title,
  questionNumber,
  isActive = false,
  onFocus,
  onBlur,
  onDuplicate,
  onDelete,
  children,
  isDragging = false,
  dragHandleProps,
}: GoogleFormsQuestionCardProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [showActions, setShowActions] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      style={{
        backgroundColor: themeColors.card,
        borderRadius: borderRadius.lg,
        marginBottom: spacing[6],
        boxShadow: isActive ? `0 0 0 2px ${colors.primary}` : shadows.md,
        border: isActive ? `2px solid ${colors.primary}` : `1px solid ${themeColors.border}`,
        transition: 'all 200ms ease',
        opacity: isDragging ? 0.5 : 1,
      }}
      onClick={onFocus}
    >
      <div
        style={{
          display: 'flex',
          gap: spacing[4],
          padding: spacing[6],
        }}
      >
        {/* Drag Handle */}
        {dragHandleProps && (
          <div
            {...dragHandleProps}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              cursor: 'grab',
              color: themeColors.text.tertiary,
              marginTop: spacing[1],
            }}
          >
            <GripVertical size={18} />
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, width: '100%' }}>
          {children}
        </div>

        {/* Action Buttons */}
        {showActions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            style={{
              display: 'flex',
              gap: spacing[2],
              alignItems: 'flex-start',
            }}
          >
            {onDuplicate && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicate();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderRadius: borderRadius.md,
                  color: themeColors.text.secondary,
                  cursor: 'pointer',
                  transition: 'all 150ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primaryLight;
                  e.currentTarget.style.color = colors.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = themeColors.text.secondary;
                }}
              >
                <Copy size={18} />
              </button>
            )}

            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Are you sure you want to delete this question?')) {
                    onDelete();
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderRadius: borderRadius.md,
                  color: themeColors.text.secondary,
                  cursor: 'pointer',
                  transition: 'all 150ms ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFEBEE';
                  e.currentTarget.style.color = '#EA4335';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = themeColors.text.secondary;
                }}
              >
                <Trash2 size={18} />
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
