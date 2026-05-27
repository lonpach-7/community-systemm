'use client';

import React, { useState } from 'react';
import { spacing, colors, borderRadius, shadows, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { FieldToolbox, FieldPreview } from '@/components/forms/FieldPreview';
import { FormSettingsPanel } from '@/components/forms/FormSettingsPanel';
import { Form, FormField } from '@/types';
import { generateId } from '@/lib/utils';

// Mock form for demo
const mockForm: Form = {
  id: '1',
  title: 'Customer Feedback Form',
  description: 'Help us improve by sharing your feedback',
  fields: [
    {
      id: generateId(),
      type: 'short-answer',
      title: 'What is your name?',
      required: true,
      placeholder: 'Enter your full name',
    },
    {
      id: generateId(),
      type: 'paragraph',
      title: 'Tell us about your experience',
      required: false,
      placeholder: 'Share your thoughts...',
    },
  ],
  acceptResponses: true,
  emailCollection: false,
  createdAt: new Date(),
  updatedAt: new Date(),
  responseCount: 0,
};

export default function FormBuilderPage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [form, setForm] = useState<Form>(mockForm);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDescription, setEditingDescription] = useState(false);

  const handleAddField = (fieldType: FormField['type']) => {
    const newField: FormField = {
      id: generateId(),
      type: fieldType,
      title: `Question ${form.fields.length + 1}`,
      required: false,
      options: ['multiple-choice', 'checkboxes', 'dropdown'].includes(fieldType)
        ? ['Option 1', 'Option 2']
        : undefined,
    };

    setForm({
      ...form,
      fields: [...form.fields, newField],
    });
  };

  const handleUpdateField = (fieldId: string, updates: Partial<FormField>) => {
    setForm({
      ...form,
      fields: form.fields.map(f => f.id === fieldId ? { ...f, ...updates } : f),
    });
  };

  const handleDeleteField = (fieldId: string) => {
    setForm({
      ...form,
      fields: form.fields.filter(f => f.id !== fieldId),
    });
  };

  const handleDuplicateField = (fieldId: string) => {
    const fieldToDuplicate = form.fields.find(f => f.id === fieldId);
    if (!fieldToDuplicate) return;

    const duplicatedField: FormField = {
      ...fieldToDuplicate,
      id: generateId(),
      title: `${fieldToDuplicate.title} (copy)`,
    };

    const index = form.fields.indexOf(fieldToDuplicate);
    const newFields = [...form.fields];
    newFields.splice(index + 1, 0, duplicatedField);

    setForm({
      ...form,
      fields: newFields,
    });
  };

  const handleSaveForm = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSaving(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        backgroundColor: themeColors.background,
        minHeight: '100vh',
      }}
    >
      {/* Left Panel - Toolbox */}
      <FieldToolbox onAddField={handleAddField} />

      {/* Center Panel - Canvas */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: spacing[8],
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        {/* Form Header */}
        <div
          style={{
            backgroundColor: themeColors.card,
            borderRadius: borderRadius.lg,
            padding: spacing[6],
            marginBottom: spacing[6],
            boxShadow: shadows.sm,
          }}
        >
          {/* Title */}
          {editingTitle ? (
            <input
              autoFocus
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              onBlur={() => setEditingTitle(false)}
              onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
              style={{
                fontSize: '28px',
                fontWeight: 700,
                border: 'none',
                backgroundColor: 'transparent',
                color: themeColors.text.primary,
                width: '100%',
                fontFamily: 'inherit',
                marginBottom: spacing[2],
              }}
            />
          ) : (
            <h1
              onClick={() => setEditingTitle(true)}
              style={{
                fontSize: '28px',
                fontWeight: 700,
                margin: 0,
                marginBottom: spacing[2],
                color: themeColors.text.primary,
                cursor: 'pointer',
                transition: transitions.base,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = themeColors.text.primary;
              }}
            >
              {form.title}
            </h1>
          )}

          {/* Description */}
          {editingDescription ? (
            <textarea
              autoFocus
              value={form.description || ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              onBlur={() => setEditingDescription(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) setEditingDescription(false);
              }}
              style={{
                fontSize: '14px',
                border: 'none',
                backgroundColor: 'transparent',
                color: themeColors.text.secondary,
                width: '100%',
                fontFamily: 'inherit',
                resize: 'none',
                minHeight: '60px',
              }}
            />
          ) : (
            <p
              onClick={() => setEditingDescription(true)}
              style={{
                fontSize: '14px',
                color: themeColors.text.secondary,
                margin: 0,
                cursor: 'pointer',
                transition: transitions.base,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = themeColors.text.secondary;
              }}
            >
              {form.description || 'Click to add form description'}
            </p>
          )}
        </div>

        {/* Fields List */}
        <div>
          {form.fields.map((field) => (
            <FieldPreview
              key={field.id}
              field={field}
              onEdit={() => setEditingFieldId(field.id)}
              onDelete={() => handleDeleteField(field.id)}
              onDuplicate={() => handleDuplicateField(field.id)}
            />
          ))}
        </div>

        {/* Add First Field Prompt */}
        {form.fields.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: spacing[12],
              color: themeColors.text.tertiary,
            }}
          >
            <p style={{ fontSize: '18px', margin: 0, marginBottom: spacing[2] }}>
              âž• Start by adding a field from the left panel
            </p>
          </div>
        )}

        {/* Save Button */}
        <div
          style={{
            marginTop: spacing[8],
            display: 'flex',
            gap: spacing[3],
            justifyContent: 'center',
          }}
        >
          <button
            onClick={handleSaveForm}
            style={{
              padding: `${spacing[3]} ${spacing[6]}`,
              backgroundColor: colors.primary,
              color: 'white',
              border: 'none',
              borderRadius: borderRadius.md,
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 600,
              transition: transitions.base,
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = shadows.lg;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            disabled={isSaving}
          >
            {isSaving ? 'â³ Saving...' : 'ðŸ’¾ Save Form'}
          </button>

          <button
            style={{
              padding: `${spacing[3]} ${spacing[6]}`,
              backgroundColor: themeColors.hover,
              color: themeColors.text.primary,
              border: `1px solid ${themeColors.border}`,
              borderRadius: borderRadius.md,
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 600,
              transition: transitions.base,
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.error;
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderColor = colors.error;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = themeColors.hover;
              e.currentTarget.style.color = themeColors.text.primary;
              e.currentTarget.style.borderColor = themeColors.border;
            }}
          >
            â† Back
          </button>
        </div>

        <div style={{ height: spacing[8] }} />
      </div>

      {/* Right Panel - Settings */}
      <FormSettingsPanel form={form} isSaving={isSaving} />
    </div>
  );
}

