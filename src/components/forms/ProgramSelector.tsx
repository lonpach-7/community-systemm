'use client';

import React from 'react';
import { ProgramCategory, ProgramOption } from '@/types/questionnaire';
import { Select } from '@/components/forms/Select';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { PROGRAM_STRUCTURE } from '@/lib/questionnaire-constants';

interface ProgramSelectorProps {
  category: ProgramCategory | '';
  option: ProgramOption | '';
  onCategoryChange: (category: ProgramCategory) => void;
  onOptionChange: (option: ProgramOption) => void;
  errors?: {
    category?: string;
    option?: string;
  };
}

export function ProgramSelector({
  category,
  option,
  onCategoryChange,
  onOptionChange,
  errors = {},
}: ProgramSelectorProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const categoryOptions = Object.entries(PROGRAM_STRUCTURE).map(([key, value]) => ({
    value: key,
    label: value.label,
  }));

  const optionOptions =
    category && category in PROGRAM_STRUCTURE
      ? PROGRAM_STRUCTURE[category as ProgramCategory].options
      : [];

  return (
    <div
      style={{
        padding: spacing[4],
        border: `1px solid ${themeColors.border}`,
        borderRadius: borderRadius.md,
        backgroundColor: themeColors.hover,
      }}
    >
      <h4
        style={{
          fontSize: '16px',
          fontWeight: 600,
          color: themeColors.text.primary,
          margin: 0,
          marginBottom: spacing[4],
        }}
      >
        Program Selection
      </h4>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: spacing[4],
        }}
      >
        <Select
          label="Program Category"
          options={categoryOptions}
          value={category}
          onChange={(e) => {
            onCategoryChange(e.target.value as ProgramCategory);
            onOptionChange('' as any);
          }}
          error={errors.category}
          required
        />

        {category && (
          <Select
            label="Program Option"
            options={optionOptions}
            value={option}
            onChange={(e) => onOptionChange(e.target.value as ProgramOption)}
            error={errors.option}
            required
          />
        )}
      </div>
    </div>
  );
}
