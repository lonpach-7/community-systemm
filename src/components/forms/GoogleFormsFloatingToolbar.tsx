'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { colors, spacing, borderRadius, shadows, typography, zIndex } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import {
  Plus,
  Upload,
  Type,
  Image,
  Video,
  Layers,
  Grid3x3,
} from 'lucide-react';

interface FloatingToolbarButton {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color?: string;
}

interface GoogleFormsFloatingToolbarProps {
  onAddQuestion?: () => void;
  onAddTitle?: () => void;
  onAddImage?: () => void;
  onAddVideo?: () => void;
  onAddSection?: () => void;
  onImportQuestions?: () => void;
  onAddGrid?: () => void;
}

export function GoogleFormsFloatingToolbar({
  onAddQuestion,
  onAddTitle,
  onAddImage,
  onAddVideo,
  onAddSection,
  onImportQuestions,
  onAddGrid,
}: GoogleFormsFloatingToolbarProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [isExpanded, setIsExpanded] = React.useState(false);

  const buttons: FloatingToolbarButton[] = [
    { icon: <Plus size={20} />, label: 'Add question', onClick: onAddQuestion || (() => {}) },
    { icon: <Type size={20} />, label: 'Add title', onClick: onAddTitle || (() => {}) },
    { icon: <Image size={20} />, label: 'Add image', onClick: onAddImage || (() => {}) },
    { icon: <Video size={20} />, label: 'Add video', onClick: onAddVideo || (() => {}) },
    { icon: <Layers size={20} />, label: 'Add section', onClick: onAddSection || (() => {}) },
    { icon: <Upload size={20} />, label: 'Import', onClick: onImportQuestions || (() => {}) },
    { icon: <Grid3x3 size={20} />, label: 'Add grid', onClick: onAddGrid || (() => {}) },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        right: spacing[6],
        bottom: spacing[6],
        zIndex: zIndex.fixed,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing[3],
        alignItems: 'flex-end',
      }}
    >
      {/* Expanded Buttons */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: spacing[3],
          }}
        >
          {buttons.slice(1).map((button, index) => (
            <motion.button
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                button.onClick();
                setIsExpanded(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                borderRadius: borderRadius.full,
                backgroundColor: themeColors.card,
                border: `1px solid ${themeColors.border}`,
                color: themeColors.text.secondary,
                cursor: 'pointer',
                boxShadow: shadows.md,
                transition: 'all 150ms ease',
                fontFamily: typography.font,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryLight;
                e.currentTarget.style.color = colors.primary;
                e.currentTarget.style.boxShadow = shadows.lg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = themeColors.card;
                e.currentTarget.style.color = themeColors.text.secondary;
                e.currentTarget.style.boxShadow = shadows.md;
              }}
              title={button.label}
            >
              {button.icon}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Main Add Button */}
      <motion.button
        onClick={() => {
          if (!isExpanded) {
            setIsExpanded(true);
          } else {
            buttons[0].onClick();
            setIsExpanded(false);
          }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          borderRadius: borderRadius.full,
          backgroundColor: colors.primary,
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          boxShadow: shadows.lg,
          transition: 'all 150ms ease',
          fontFamily: typography.font,
          fontSize: '24px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = colors.primaryHover;
          e.currentTarget.style.boxShadow = shadows.xl;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.primary;
          e.currentTarget.style.boxShadow = shadows.lg;
        }}
      >
        <Plus size={24} />
      </motion.button>
    </div>
  );
}
