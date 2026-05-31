'use client';

import React from 'react';
import { colors, spacing, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { GoogleFormsTopNav } from './GoogleFormsTopNav';
import { GoogleFormsHeader } from './GoogleFormsHeader';
import { GoogleFormsFloatingToolbar } from './GoogleFormsFloatingToolbar';

interface GoogleFormsLayoutProps {
  formTitle?: string;
  formDescription?: string;
  onFormTitleChange?: (title: string) => void;
  onFormDescriptionChange?: (description: string) => void;
  onPreview?: () => void;
  onSettings?: () => void;
  onPublish?: () => void;
  onAddQuestion?: () => void;
  onAddTitle?: () => void;
  onAddImage?: () => void;
  onAddVideo?: () => void;
  onAddSection?: () => void;
  onImportQuestions?: () => void;
  onAddGrid?: () => void;
  children?: React.ReactNode;
  isEditable?: boolean;
  showHeader?: boolean;
  showToolbar?: boolean;
}

export function GoogleFormsLayout({
  formTitle,
  formDescription,
  onFormTitleChange,
  onFormDescriptionChange,
  onPreview,
  onSettings,
  onPublish,
  onAddQuestion,
  onAddTitle,
  onAddImage,
  onAddVideo,
  onAddSection,
  onImportQuestions,
  onAddGrid,
  children,
  isEditable = true,
  showHeader = true,
  showToolbar = true,
}: GoogleFormsLayoutProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  return (
    <div
      style={{
        backgroundColor: themeColors.background,
        minHeight: '100vh',
        fontFamily: typography.font,
      }}
    >
      {/* Top Navigation */}
      <GoogleFormsTopNav
        formTitle={formTitle}
        onTitleChange={onFormTitleChange}
        onPreview={onPreview}
        onSettings={onSettings}
        onPublish={onPublish}
        isEditable={isEditable}
      />

      {/* Main Content */}
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: `${spacing[8]} ${spacing[4]}`,
        }}
      >
        {/* Form Header */}
        {showHeader && (
          <GoogleFormsHeader
            title={formTitle}
            description={formDescription}
            onTitleChange={onFormTitleChange}
            onDescriptionChange={onFormDescriptionChange}
            isEditable={isEditable}
          />
        )}

        {/* Questions Section */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {children}
        </div>

        {/* Empty State */}
        {!children && (
          <div
            style={{
              textAlign: 'center',
              padding: `${spacing[12]} ${spacing[4]}`,
              color: themeColors.text.secondary,
            }}
          >
            <p style={{ fontSize: typography.sizes.base }}>
              Start adding questions to your form
            </p>
          </div>
        )}
      </div>

      {/* Floating Toolbar */}
      {showToolbar && (
        <GoogleFormsFloatingToolbar
          onAddQuestion={onAddQuestion}
          onAddTitle={onAddTitle}
          onAddImage={onAddImage}
          onAddVideo={onAddVideo}
          onAddSection={onAddSection}
          onImportQuestions={onImportQuestions}
          onAddGrid={onAddGrid}
        />
      )}
    </div>
  );
}
