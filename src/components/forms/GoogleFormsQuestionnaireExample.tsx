'use client';

import React from 'react';
import {
  GoogleFormsLayout,
  GoogleFormsQuestionCard,
  GoogleFormsInput,
  GoogleFormsTextarea,
  GoogleFormsSelect,
  GoogleFormsButton,
} from './index-google-forms';
import { spacing, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface ExampleFormProps {
  onSubmit?: (data: any) => void;
}

/**
 * Example implementation of a Community Questionnaire Form using Google Forms design
 * 
 * This demonstrates how to:
 * 1. Use the GoogleFormsLayout wrapper
 * 2. Use GoogleFormsQuestionCard for each question
 * 3. Use specialized input components (Input, Textarea, Select)
 * 4. Maintain form state and validation
 * 5. Create a professional, modern form UI
 * 
 * Usage: Replace your existing form implementation with this structure
 */
export function GoogleFormsQuestionnaireExample({ onSubmit }: ExampleFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  
  const [formData, setFormData] = React.useState({
    communityName: '',
    catchmentArea: '',
    leaderName: '',
    email: '',
    description: '',
    category: '',
  });

  const [activeQuestionId, setActiveQuestionId] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form
    const newErrors: Record<string, string> = {};
    if (!formData.communityName) newErrors.communityName = 'Community name is required';
    if (!formData.catchmentArea) newErrors.catchmentArea = 'Catchment area is required';
    if (!formData.leaderName) newErrors.leaderName = 'Leader name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <GoogleFormsLayout
        formTitle="Community Questionnaire"
        formDescription="Please provide information about your community"
        onFormTitleChange={(title) => console.log('Title changed:', title)}
        onFormDescriptionChange={(desc) => console.log('Description changed:', desc)}
        onPreview={() => console.log('Preview clicked')}
        onSettings={() => console.log('Settings clicked')}
        onPublish={() => console.log('Publish clicked')}
        onAddQuestion={() => console.log('Add question clicked')}
        isEditable={true}
        showToolbar={true}
      >
        {/* Question 1: Community Name */}
        <GoogleFormsQuestionCard
          id="q1"
          questionNumber={1}
          isActive={activeQuestionId === 'q1'}
          onFocus={() => setActiveQuestionId('q1')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsInput
            label="Community Name"
            placeholder="Enter the name of your community"
            value={formData.communityName}
            onChange={(e) => setFormData({ ...formData, communityName: e.target.value })}
            error={errors.communityName}
            isRequired
          />
        </GoogleFormsQuestionCard>

        {/* Question 2: Catchment Area */}
        <GoogleFormsQuestionCard
          id="q2"
          questionNumber={2}
          isActive={activeQuestionId === 'q2'}
          onFocus={() => setActiveQuestionId('q2')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsTextarea
            label="Catchment Area"
            placeholder="Describe the catchment area"
            value={formData.catchmentArea}
            onChange={(e) => setFormData({ ...formData, catchmentArea: e.target.value })}
            error={errors.catchmentArea}
            isRequired
          />
        </GoogleFormsQuestionCard>

        {/* Question 3: Leader Name */}
        <GoogleFormsQuestionCard
          id="q3"
          questionNumber={3}
          isActive={activeQuestionId === 'q3'}
          onFocus={() => setActiveQuestionId('q3')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsInput
            label="Leader Name"
            placeholder="Enter the leader's name"
            value={formData.leaderName}
            onChange={(e) => setFormData({ ...formData, leaderName: e.target.value })}
            error={errors.leaderName}
            isRequired
          />
        </GoogleFormsQuestionCard>

        {/* Question 4: Email */}
        <GoogleFormsQuestionCard
          id="q4"
          questionNumber={4}
          isActive={activeQuestionId === 'q4'}
          onFocus={() => setActiveQuestionId('q4')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsInput
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            isRequired
          />
        </GoogleFormsQuestionCard>

        {/* Question 5: Category */}
        <GoogleFormsQuestionCard
          id="q5"
          questionNumber={5}
          isActive={activeQuestionId === 'q5'}
          onFocus={() => setActiveQuestionId('q5')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsSelect
            label="Community Category"
            placeholder="Select a category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={[
              { value: 'urban', label: 'Urban' },
              { value: 'rural', label: 'Rural' },
              { value: 'suburban', label: 'Suburban' },
            ]}
            isRequired
          />
        </GoogleFormsQuestionCard>

        {/* Question 6: Description */}
        <GoogleFormsQuestionCard
          id="q6"
          questionNumber={6}
          isActive={activeQuestionId === 'q6'}
          onFocus={() => setActiveQuestionId('q6')}
          onBlur={() => setActiveQuestionId(null)}
        >
          <GoogleFormsTextarea
            label="Additional Details"
            placeholder="Provide any additional information"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </GoogleFormsQuestionCard>

        {/* Submit Section */}
        <div style={{ marginTop: spacing[8], paddingBottom: spacing[8] }}>
          <GoogleFormsButton variant="primary" size="lg">
            Submit
          </GoogleFormsButton>
        </div>
      </GoogleFormsLayout>
    </form>
  );
}
