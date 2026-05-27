'use client';

import React from 'react';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { Tabs, Checkbox, Select } from '@/components/ui/index';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Form } from '@/types';

interface FormSettingsPanelProps {
  form: Form | null;
  onSettingChange?: (setting: string, value: boolean | string) => void;
  isSaving?: boolean;
}

export function FormSettingsPanel({
  form,
  onSettingChange,
  isSaving,
}: FormSettingsPanelProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  if (!form) {
    return (
      <div
        style={{
          width: '300px',
          backgroundColor: themeColors.card,
          borderLeft: `1px solid ${themeColors.border}`,
          padding: spacing[4],
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: themeColors.text.tertiary,
          fontSize: '14px',
        }}
      >
        Select a form to edit settings
      </div>
    );
  }

  const tabs = [
    {
      label: 'Question',
      value: 'question',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[3] }}>
          <div>
            <label style={{ display: 'block', marginBottom: spacing[2], fontSize: '13px', fontWeight: 600 }}>
              Question Settings
            </label>
            <Checkbox
              label="Required"
              onChange={(e) => onSettingChange?.('required', e.target.checked)}
            />
          </div>
        </div>
      ),
    },
    {
      label: 'Form',
      value: 'form',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[3] }}>
          <Checkbox
            label="Accept responses"
            defaultChecked={form.acceptResponses}
            onChange={(e) => onSettingChange?.('acceptResponses', e.target.checked)}
          />
          <Checkbox
            label="Limit responses"
            onChange={(e) => onSettingChange?.('limitResponses', e.target.checked)}
          />
          <Checkbox
            label="Collect email addresses"
            defaultChecked={form.emailCollection}
            onChange={(e) => onSettingChange?.('emailCollection', e.target.checked)}
          />
        </div>
      ),
    },
    {
      label: 'Theme',
      value: 'theme',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[3] }}>
          <div>
            <label style={{ display: 'block', marginBottom: spacing[2], fontSize: '13px', fontWeight: 600 }}>
              Primary Color
            </label>
            <div style={{ display: 'flex', gap: spacing[2], alignItems: 'center' }}>
              <input
                type="color"
                defaultValue={form.theme?.primaryColor || colors.primary}
                onChange={(e) => onSettingChange?.('primaryColor', e.target.value)}
                style={{
                  width: '50px',
                  height: '40px',
                  border: 'none',
                  borderRadius: borderRadius.md,
                  cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: '12px', color: themeColors.text.tertiary }}>
                {form.theme?.primaryColor || colors.primary}
              </span>
            </div>
          </div>
          <Checkbox
            label="Dark mode"
            defaultChecked={form.theme?.darkMode}
            onChange={(e) => onSettingChange?.('darkMode', e.target.checked)}
          />
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        width: '300px',
        backgroundColor: themeColors.card,
        borderLeft: `1px solid ${themeColors.border}`,
        padding: spacing[4],
        overflowY: 'auto',
        height: 'calc(100vh - 64px)',
      }}
    >
      <div style={{ marginBottom: spacing[4] }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing[2],
            fontSize: '12px',
            color: themeColors.text.tertiary,
          }}
        >
          {isSaving ? (
            <>
              <span>â³ Saving...</span>
            </>
          ) : (
            <>
              <span>âœ“</span>
              <span>Saved</span>
            </>
          )}
        </div>
      </div>

      <Tabs tabs={tabs} />
    </div>
  );
}
