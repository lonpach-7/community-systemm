'use client';

import React, { useCallback } from 'react';
import { Meeting } from '@/types/questionnaire';
import { Select } from '@/components/forms/Select';
import { MeetingPlanningForm } from '@/components/forms/MeetingPlanningForm';
import { MeetingMinutesForm } from '@/components/forms/MeetingMinutesForm';
import { spacing, borderRadius } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { MEETING_TYPES } from '@/lib/questionnaire-constants';

interface MeetingSectionProps {
  data: Meeting;
  onChange: (field: keyof Meeting, value: any) => void;
  errors?: Partial<Record<string, any>>;
}

export function MeetingSection({
  data,
  onChange,
  errors = {},
}: MeetingSectionProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleMeetingTypeChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange('meetingType', e.target.value);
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

  const handleMinutesChange = useCallback(
    (field: string, value: any) => {
      onChange('minutes', {
        ...data.minutes,
        [field]: value,
      });
    },
    [onChange, data.minutes]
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
          Section D: Meeting Module
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: themeColors.text.secondary,
            margin: `${spacing[2]} 0 0 0`,
          }}
        >
          Submit meeting planning or minutes documentation.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[4],
        }}
      >
        {/* Meeting Type Selector */}
        <Select
          label="Meeting Type"
          options={MEETING_TYPES}
          value={data.meetingType}
          onChange={handleMeetingTypeChange}
          error={errors.meetingType}
          required
        />

        {/* Meeting Planning or Minutes Form */}
        {data.meetingType === 'planning' && data.planning && (
          <MeetingPlanningForm
            data={data.planning}
            onChange={handlePlanningChange}
            errors={errors.planning}
          />
        )}

        {data.meetingType === 'minutes' && data.minutes && (
          <MeetingMinutesForm
            data={data.minutes}
            onChange={handleMinutesChange}
            errors={errors.minutes}
          />
        )}
      </div>
    </div>
  );
}
