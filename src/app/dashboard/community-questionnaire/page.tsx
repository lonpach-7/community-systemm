'use client';

import React, { useState } from 'react';
import { CommunityQuestionnaireForm } from '@/components/forms/CommunityQuestionnaireForm';
import { CommunityQuestionnaireData } from '@/types/questionnaire';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

export default function CommunityQuestionnairePage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: CommunityQuestionnaireData) => {
    setIsLoading(true);
    try {
      // Save to localStorage
      const submissions = JSON.parse(localStorage.getItem('questionnaire_submissions') || '[]');
      const newSubmission = {
        id: `submission_${Date.now()}`,
        ...data,
        submittedAt: new Date().toISOString(),
      };
      submissions.push(newSubmission);
      localStorage.setItem('questionnaire_submissions', JSON.stringify(submissions));

      console.log('✓ Questionnaire saved to storage:', newSubmission);
    } catch (error) {
      console.error('Error saving questionnaire:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: themeColors.background, minHeight: '100vh' }}>
      <CommunityQuestionnaireForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
