'use client';

import React, { useCallback } from 'react';
import { ActivityReporting, ActivityResource } from '@/types/questionnaire';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/forms/Textarea';
import { Select } from '@/components/forms/Select';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { RESOURCE_PROVIDERS } from '@/lib/questionnaire-constants';

interface ActivityReportingFormProps {
  data: ActivityReporting;
  onChange: (field: keyof ActivityReporting, value: any) => void;
  errors?: Partial<Record<keyof ActivityReporting, string>>;
}

export function ActivityReportingForm({
  data,
  onChange,
  errors = {},
}: ActivityReportingFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleInputChange = useCallback(
    (field: keyof Omit<ActivityReporting, 'resourcesUtilized'>) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(field, e.target.value);
      },
    [onChange]
  );

  const handleResourceChange = useCallback(
    (field: keyof ActivityResource) => (value: string) => {
      onChange('resourcesUtilized', {
        ...data.resourcesUtilized,
        [field]: value,
      });
    },
    [onChange, data.resourcesUtilized]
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
        Activity Reporting Details
      </h3>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[4],
        }}
      >
        <Textarea
          label="What Was Done"
          placeholder="Describe what was done, why it was done, and how it was executed..."
          value={data.whatWasDone}
          onChange={handleInputChange('whatWasDone')}
          error={errors.whatWasDone}
          required
        />

        <Textarea
          label="Outcomes Achieved"
          placeholder="Describe the actual outcomes and results achieved..."
          value={data.outcomesAchieved}
          onChange={handleInputChange('outcomesAchieved')}
          error={errors.outcomesAchieved}
          required
        />

        <Textarea
          label="Next Steps"
          placeholder="Describe any next steps or follow-up actions planned..."
          value={data.nextSteps}
          onChange={handleInputChange('nextSteps')}
          error={errors.nextSteps}
          required
        />

        <div
          style={{
            padding: spacing[4],
            border: `1px solid ${themeColors.border}`,
            borderRadius: borderRadius.md,
            backgroundColor: themeColors.card,
          }}
        >
          <h4
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: themeColors.text.primary,
              margin: 0,
              marginBottom: spacing[3],
            }}
          >
            Resources Utilized
          </h4>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: spacing[3],
            }}
          >
            <Input
              label="Facilitators"
              placeholder="Enter facilitators used"
              value={data.resourcesUtilized.facilitators || ''}
              onChange={(e) => handleResourceChange('facilitators')(e.target.value)}
            />

            <Input
              label="Materials"
              placeholder="Enter materials used"
              value={data.resourcesUtilized.materials || ''}
              onChange={(e) => handleResourceChange('materials')(e.target.value)}
            />

            <Input
              label="Funds"
              placeholder="Enter funds used"
              value={data.resourcesUtilized.funds || ''}
              onChange={(e) => handleResourceChange('funds')(e.target.value)}
            />

            <Input
              label="Equipment"
              placeholder="Enter equipment used"
              value={data.resourcesUtilized.equipment || ''}
              onChange={(e) => handleResourceChange('equipment')(e.target.value)}
            />

            <Select
              label="Resource Provider"
              options={RESOURCE_PROVIDERS}
              value={data.resourcesUtilized.provider || ''}
              onChange={(e) => handleResourceChange('provider')(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
