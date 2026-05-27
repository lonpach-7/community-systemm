'use client';

import React, { useCallback } from 'react';
import { ActivityPlanning, ActivityResource } from '@/types/questionnaire';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/forms/Textarea';
import { Select } from '@/components/forms/Select';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { RESOURCE_PROVIDERS } from '@/lib/questionnaire-constants';

interface ActivityPlanningFormProps {
  data: ActivityPlanning;
  onChange: (field: keyof ActivityPlanning, value: any) => void;
  errors?: Partial<Record<keyof ActivityPlanning, string>>;
}

export function ActivityPlanningForm({
  data,
  onChange,
  errors = {},
}: ActivityPlanningFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleInputChange = useCallback(
    (field: keyof Omit<ActivityPlanning, 'resourcesNeeded'>) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(field, e.target.value);
      },
    [onChange]
  );

  const handleResourceChange = useCallback(
    (field: keyof ActivityResource) => (value: string) => {
      onChange('resourcesNeeded', {
        ...data.resourcesNeeded,
        [field]: value,
      });
    },
    [onChange, data.resourcesNeeded]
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
        Activity Planning Details
      </h3>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[4],
        }}
      >
        <Textarea
          label="What You Plan to Do"
          placeholder="Describe what you plan to do, why, and how you will do it..."
          value={data.whatYouPlanToDo}
          onChange={handleInputChange('whatYouPlanToDo')}
          error={errors.whatYouPlanToDo}
          required
        />

        <Textarea
          label="Expected Outcomes"
          placeholder="Describe the expected outcomes of this activity..."
          value={data.expectedOutcomes}
          onChange={handleInputChange('expectedOutcomes')}
          error={errors.expectedOutcomes}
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
            Resources Needed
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
              placeholder="Enter facilitators needed"
              value={data.resourcesNeeded.facilitators || ''}
              onChange={(e) => handleResourceChange('facilitators')(e.target.value)}
            />

            <Input
              label="Materials"
              placeholder="Enter materials needed"
              value={data.resourcesNeeded.materials || ''}
              onChange={(e) => handleResourceChange('materials')(e.target.value)}
            />

            <Input
              label="Funds"
              placeholder="Enter budget needed"
              value={data.resourcesNeeded.funds || ''}
              onChange={(e) => handleResourceChange('funds')(e.target.value)}
            />

            <Input
              label="Equipment"
              placeholder="Enter equipment needed"
              value={data.resourcesNeeded.equipment || ''}
              onChange={(e) => handleResourceChange('equipment')(e.target.value)}
            />

            <Select
              label="Acquisition Method"
              options={RESOURCE_PROVIDERS}
              value={data.resourcesNeeded.acquisitionMethod || ''}
              onChange={(e) =>
                handleResourceChange('acquisitionMethod')(e.target.value)
              }
            />
          </div>
        </div>

        <Textarea
          label="How Resources Will Be Used"
          placeholder="Explain how the resources will be utilized..."
          value={data.howResourcesWillBeUsed}
          onChange={handleInputChange('howResourcesWillBeUsed')}
          error={errors.howResourcesWillBeUsed}
          required
        />
      </div>
    </div>
  );
}
