'use client';

import React from 'react';
import { spacing, colors, borderRadius, transitions } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { FormField } from '@/types';

interface FieldPreviewProps {
  field: FormField;
  onEdit?: () => void;
  onDelete?: () => void;
  onDuplicate?: () => void;
  isDragging?: boolean;
}

export function FieldPreview({
  field,
  onEdit,
  onDelete,
  onDuplicate,
  isDragging,
}: FieldPreviewProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const renderFieldType = (type: string) => {
    switch (type) {
      case 'short-answer':
        return 'Short Answer';
      case 'paragraph':
        return 'Paragraph';
      case 'multiple-choice':
        return 'Multiple Choice';
      case 'checkboxes':
        return 'Checkboxes';
      case 'dropdown':
        return 'Dropdown';
      case 'file-upload':
        return 'File Upload';
      case 'rating':
        return 'Rating';
      default:
        return type;
    }
  };

  return (
    <div
      style={{
        backgroundColor: themeColors.card,
        borderRadius: borderRadius.md,
        border: `1px solid ${themeColors.border}`,
        padding: spacing[4],
        marginBottom: spacing[3],
        opacity: isDragging ? 0.5 : 1,
        transition: transitions.base,
      }}
      draggable
    >
      <div style={{ display: 'flex', gap: spacing[3], alignItems: 'flex-start' }}>
        {/* Drag Handle */}
        <div
          style={{
            cursor: 'grab',
            color: themeColors.text.tertiary,
            fontSize: '18px',
            paddingTop: spacing[1],
          }}
        >
          ⋮⋮
        </div>

        {/* Field Content */}
        <div style={{ flex: 1 }}>
          <div
            onClick={onEdit}
            style={{
              cursor: 'pointer',
              marginBottom: spacing[2],
            }}
          >
            <h4
              style={{
                margin: 0,
                fontSize: '16px',
                fontWeight: 600,
                color: themeColors.text.primary,
                marginBottom: spacing[1],
              }}
            >
              {field.title}
            </h4>
            <p
              style={{
                margin: 0,
                fontSize: '13px',
                color: themeColors.text.tertiary,
              }}
            >
              {renderFieldType(field.type)}
            </p>
          </div>

          {/* Field Input Preview */}
          <div style={{ marginBottom: spacing[3] }}>
            {field.type === 'short-answer' && (
              <input
                type="text"
                placeholder={field.placeholder || 'Short answer text'}
                disabled
                style={{
                  width: '100%',
                  padding: `${spacing[2]} ${spacing[2]}`,
                  borderRadius: borderRadius.sm,
                  border: `1px solid ${themeColors.border}`,
                  backgroundColor: themeColors.hover,
                  fontSize: '13px',
                }}
              />
            )}

            {field.type === 'paragraph' && (
              <textarea
                placeholder={field.placeholder || 'Long paragraph text'}
                disabled
                style={{
                  width: '100%',
                  padding: `${spacing[2]} ${spacing[2]}`,
                  borderRadius: borderRadius.sm,
                  border: `1px solid ${themeColors.border}`,
                  backgroundColor: themeColors.hover,
                  fontSize: '13px',
                  minHeight: '80px',
                  fontFamily: 'inherit',
                  resize: 'none',
                }}
              />
            )}

            {(field.type === 'multiple-choice' || field.type === 'checkboxes') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[2] }}>
                {field.options?.map((opt, idx) => (
                  <label
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: spacing[2],
                      cursor: 'default',
                    }}
                  >
                    <input
                      type={field.type === 'checkboxes' ? 'checkbox' : 'radio'}
                      disabled
                    />
                    <span style={{ fontSize: '13px', color: themeColors.text.secondary }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {field.type === 'dropdown' && (
              <select
                disabled
                style={{
                  width: '100%',
                  padding: `${spacing[2]} ${spacing[2]}`,
                  borderRadius: borderRadius.sm,
                  border: `1px solid ${themeColors.border}`,
                  backgroundColor: themeColors.hover,
                  fontSize: '13px',
                }}
              >
                <option>Select an option</option>
                {field.options?.map((opt, idx) => (
                  <option key={idx}>{opt}</option>
                ))}
              </select>
            )}

            {field.type === 'file-upload' && (
              <button
                disabled
                style={{
                  padding: `${spacing[3]} ${spacing[4]}`,
                  backgroundColor: themeColors.hover,
                  border: `2px dashed ${themeColors.border}`,
                  borderRadius: borderRadius.md,
                  cursor: 'default',
                  fontSize: '14px',
                  color: themeColors.text.secondary,
                  fontFamily: 'inherit',
                }}
              >
                Upload file
              </button>
            )}

            {field.type === 'rating' && (
              <div style={{ display: 'flex', gap: spacing[2] }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <span key={i} style={{ fontSize: '20px' }}>
                    ★
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Field Actions */}
          <div style={{ display: 'flex', gap: spacing[2], alignItems: 'center' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: spacing[1],
                fontSize: '13px',
                color: themeColors.text.secondary,
                cursor: 'pointer',
              }}
            >
              <input type="checkbox" checked={field.required} readOnly />
              Required
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: spacing[2] }}>
          <button
            onClick={onDuplicate}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              padding: spacing[1],
              transition: transitions.base,
            }}
            title="Duplicate field"
          >
            Duplicate
          </button>
          <button
            onClick={onDelete}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              color: colors.error,
              padding: spacing[1],
              transition: transitions.base,
            }}
            title="Delete field"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

interface FieldToolboxProps {
  onAddField?: (type: FormField['type']) => void;
}

export function FieldToolbox({ onAddField }: FieldToolboxProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  const fieldTypes: Array<{ type: FormField['type']; label: string }> = [
    { type: 'short-answer', label: 'Short Answer' },
    { type: 'paragraph', label: 'Paragraph' },
    { type: 'multiple-choice', label: 'Multiple Choice' },
    { type: 'checkboxes', label: 'Checkboxes' },
    { type: 'dropdown', label: 'Dropdown' },
    { type: 'file-upload', label: 'File Upload' },
    { type: 'rating', label: 'Rating' },
  ];

  return (
    <div
      style={{
        backgroundColor: themeColors.card,
        borderRight: `1px solid ${themeColors.border}`,
        width: '200px',
        padding: spacing[4],
        overflowY: 'auto',
        height: 'calc(100vh - 64px)',
      }}
    >
      <h3
        style={{
          margin: 0,
          marginBottom: spacing[3],
          fontSize: '14px',
          fontWeight: 600,
          color: themeColors.text.primary,
        }}
      >
        Add fields
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[2] }}>
        {fieldTypes.map(field => (
          <button
            key={field.type}
            onClick={() => onAddField?.(field.type)}
            style={{
              padding: `${spacing[3]} ${spacing[2]}`,
              backgroundColor: themeColors.hover,
              border: `1px solid ${themeColors.border}`,
              borderRadius: borderRadius.md,
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
              color: themeColors.text.primary,
              transition: transitions.base,
              fontFamily: 'inherit',
            }}
          >
            {field.label}
          </button>
        ))}
      </div>
    </div>
  );
}