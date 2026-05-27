'use client';

import React, { useCallback } from 'react';
import { Activity, ActivityType, ProgramCategory, ProgramOption } from '@/types/questionnaire';
import { Select } from '@/components/forms/Select';
import { ProgramSelector } from '@/components/forms/ProgramSelector';
import { ActivityPlanningForm } from '@/components/forms/ActivityPlanningForm';
import { ActivityReportingForm } from '@/components/forms/ActivityReportingForm';
import { spacing, borderRadius } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { ACTIVITY_TYPES } from '@/lib/questionnaire-constants';

interface ActivitySectionProps {
  data: Activity;
  onChange: (field: keyof Activity, value: any) => void;
  errors?: Partial<Record<string, any>>;
}

export function ActivitySection({
  data,
  onChange,
  errors = {},
}: ActivitySectionProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleActivityTypeChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange('activityType', e.target.value as ActivityType);
    },
    [onChange]
  );

  const handleProgramCategoryChange = useCallback(
    (category: ProgramCategory) => {
      onChange('programCategory', category);
    },
    [onChange]
  );

  const handleProgramOptionChange = useCallback(
    (option: ProgramOption) => {
      onChange('programOption', option);
    },
    [onChange]
  );

  const handlePlanningChange = useCallback(
    (field: string, value: any) => {
      onChange('planning', {
        ...data.planning,
        [field]: value,
      });
    },
    [onChange, data.planning]
  );

  const handleReportingChange = useCallback(
    (field: string, value: any) => {
      onChange('reporting', {
        ...data.reporting,
        [field]: value,
      });
    },
    [onChange, data.reporting]
  );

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
          Section C: Activity / Event
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: themeColors.text.secondary,
            margin: `${spacing[2]} 0 0 0`,
          }}
        >
          Provide details about your activity or event.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[4],
        }}
      >
        {/* Activity Type Selector */}
        <Select
          label="Activity Type"
          options={ACTIVITY_TYPES}
          value={data.activityType}
          onChange={handleActivityTypeChange}
          error={errors.activityType}
          required
        />

        {/* Program Selector */}
        {data.activityType && (
          <ProgramSelector
            category={data.programCategory || ''}
            option={data.programOption || ''}
            onCategoryChange={handleProgramCategoryChange}
            onOptionChange={handleProgramOptionChange}
            errors={{
              category: errors.programCategory,
              option: errors.programOption,
            }}
          />
        )}

        {/* Activity Planning or Reporting Form */}
        {data.activityType && data.programCategory && data.programOption && (
          <>
            {data.activityType === 'planning' && data.planning && (
              <ActivityPlanningForm
                data={data.planning}
                onChange={handlePlanningChange}
                errors={errors.planning}
              />
            )}

            {data.activityType === 'reporting' && data.reporting && (
              <ActivityReportingForm
                data={data.reporting}
                onChange={handleReportingChange}
                errors={errors.reporting}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
