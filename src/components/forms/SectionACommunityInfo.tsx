'use client';

import React, { useCallback } from 'react';
import { CommunityInfo } from '@/types/questionnaire';
import { Input } from '@/components/ui/Input';
import { spacing, borderRadius } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface SectionACommunityInfoProps {
  data: CommunityInfo;
  onChange: (field: keyof CommunityInfo, value: string) => void;
  errors?: Partial<Record<keyof CommunityInfo, string>>;
}

export function SectionACommunityInfo({
  data,
  onChange,
  errors = {},
}: SectionACommunityInfoProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const handleInputChange = useCallback(
    (field: keyof CommunityInfo) => (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(field, e.target.value);
    },
    [onChange]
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
          Section A: Community Information
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: themeColors.text.secondary,
            margin: `${spacing[2]} 0 0 0`,
          }}
        >
          Please provide details about your community.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: spacing[4],
        }}
      >
        <Input
          label="Catchment Area"
          placeholder="Enter catchment area"
          value={data.catchmentArea}
          onChange={handleInputChange('catchmentArea')}
          error={errors.catchmentArea}
          required
        />

        <Input
          label="CMC"
          placeholder="Enter CMC"
          value={data.cmc}
          onChange={handleInputChange('cmc')}
          error={errors.cmc}
          required
        />

        <Input
          label="Date Established"
          type="date"
          value={data.dateEstablished}
          onChange={handleInputChange('dateEstablished')}
          error={errors.dateEstablished}
          required
        />

        <Input
          label="Community Name"
          placeholder="Enter community name"
          value={data.communityName}
          onChange={handleInputChange('communityName')}
          error={errors.communityName}
          required
        />

        <Input
          label="Number of Shalom Leaders"
          type="number"
          placeholder="Enter number"
          value={data.numberOfShalomLeaders}
          onChange={handleInputChange('numberOfShalomLeaders')}
          error={errors.numberOfShalomLeaders}
          required
        />

        <Input
          label="Name of Community Leader Providing Information"
          placeholder="Enter leader name"
          value={data.leaderName}
          onChange={handleInputChange('leaderName')}
          error={errors.leaderName}
          required
        />

        <Input
          label="Contact Information"
          type="tel"
          placeholder="Enter phone or email"
          value={data.contactInformation}
          onChange={handleInputChange('contactInformation')}
          error={errors.contactInformation}
          required
        />
      </div>
    </div>
  );
}
