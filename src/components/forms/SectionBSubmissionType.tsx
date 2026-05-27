'use client';

import React from 'react';
import { SubmissionType } from '@/types/questionnaire';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { SUBMISSION_TYPES } from '@/lib/questionnaire-constants';

interface SectionBSubmissionTypeProps {
  value: SubmissionType | '';
  onChange: (type: SubmissionType) => void;
  error?: string;
}

export function SectionBSubmissionType({
  value,
  onChange,
  error,
}: SectionBSubmissionTypeProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  return (
    <div
      className="form-section-card"
      style={{
        padding: spacing[6],
        border: `1px solid ${themeColors.border}`,
        borderRadius: borderRadius.lg,
        marginBottom: spacing[6],
        backgroundColor: themeColors.card,
      }}
    >
      <div
        style={{
          marginBottom: spacing[6],
          paddingBottom: spacing[4],
          borderBottom: `1px solid ${themeColors.border}`,
        }}
      >
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: themeColors.text.primary,
            margin: 0,
          }}
        >
          Section B: Submission Type
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: themeColors.text.secondary,
            margin: `${spacing[2]} 0 0 0`,
          }}
        >
          Please select the type of submission you are making.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[3],
        }}
      >
        {SUBMISSION_TYPES.map((type) => (
          <label
            key={type.value}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: spacing[4],
              border: `1px solid ${
                value === type.value ? colors.primary : themeColors.border
              }`,
              borderRadius: borderRadius.md,
              backgroundColor:
                value === type.value
                  ? `${colors.primary}15`
                  : themeColors.card,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (value !== type.value) {
                e.currentTarget.style.borderColor = colors.primary;
              }
            }}
            onMouseLeave={(e) => {
              if (value !== type.value) {
                e.currentTarget.style.borderColor = themeColors.border;
              }
            }}
          >
            <input
              type="radio"
              name="submission-type"
              value={type.value}
              checked={value === type.value}
              onChange={() => onChange(type.value as SubmissionType)}
              style={{
                width: '20px',
                height: '20px',
                marginRight: spacing[3],
                cursor: 'pointer',
              }}
            />
            <div>
              <div
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  color: themeColors.text.primary,
                }}
              >
                {type.label}
              </div>
            </div>
          </label>
        ))}
      </div>

      {error && (
        <div
          style={{
            marginTop: spacing[3],
            padding: `${spacing[2]} ${spacing[3]}`,
            backgroundColor: `${colors.error}15`,
            color: colors.error,
            borderRadius: borderRadius.md,
            fontSize: '14px',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}
