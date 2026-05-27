'use client';

import React, { useCallback } from 'react';
import { MeetingPlanning } from '@/types/questionnaire';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/forms/Textarea';
import { spacing, borderRadius } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface MeetingPlanningFormProps {
  data: MeetingPlanning;
  onChange: (field: keyof MeetingPlanning, value: string) => void;
  errors?: Partial<Record<keyof MeetingPlanning, string>>;
}

export function MeetingPlanningForm({
  data,
  onChange,
  errors = {},
}: MeetingPlanningFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleInputChange = useCallback(
    (field: keyof MeetingPlanning) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(field, e.target.value);
      },
    [onChange]
  );

  return (
    <div
      style={{
        padding: spacing[6],
        border: `1px solid ${themeColors.border}`,
        borderRadius: borderRadius.lg,
        backgroundColor: themeColors.hover,
      }}
    >
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: themeColors.text.primary,
          marginBottom: spacing[4],
        }}
      >
        Meeting Planning Details
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: spacing[4],
        }}
      >
        <Input
          label="Meeting Title"
          placeholder="Enter meeting title"
          value={data.meetingTitle}
          onChange={handleInputChange('meetingTitle')}
          error={errors.meetingTitle}
          required
        />

        <Input
          label="Date & Time"
          type="datetime-local"
          value={data.dateTime}
          onChange={handleInputChange('dateTime')}
          error={errors.dateTime}
          required
        />

        <Input
          label="Venue"
          placeholder="Enter meeting venue"
          value={data.venue}
          onChange={handleInputChange('venue')}
          error={errors.venue}
          required
        />
      </div>

      <div style={{ marginTop: spacing[4] }}>
        <Textarea
          label="Agenda"
          placeholder="Enter the meeting agenda..."
          value={data.agenda}
          onChange={handleInputChange('agenda')}
          error={errors.agenda}
          required
        />
      </div>
    </div>
  );
}
