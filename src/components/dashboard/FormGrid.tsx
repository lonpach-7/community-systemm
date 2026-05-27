'use client';

import React from 'react';
import { BarChart3, ClipboardList, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { Card, CardBody } from '@/components/ui/Card';
import { spacing, colors,} from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Form } from '@/types';
import { timeAgo } from '@/lib/utils';

interface FormCardProps {
  form: Form;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewResponses?: () => void;
}

export function FormCard({
  form,
  onEdit,
  onDelete,
  onViewResponses,
}: FormCardProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <Card hoverable interactive onClick={onEdit}>
      <CardBody>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: spacing[3],
          }}
        >
          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: themeColors.text.primary,
                margin: 0,
                marginBottom: spacing[1],
              }}
            >
              {form.title}
            </h3>
            {form.description && (
              <p
                style={{
                fontSize: '13px',
                color: themeColors.text.secondary,
                margin: 0,
                marginBottom: spacing[2],
                lineHeight: 1.5,
              }}
              >
                {form.description.substring(0, 50)}...
              </p>
            )}
          </div>

          {/* 3-dot Menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: spacing[1],
                color: themeColors.text.secondary,
              }}
              aria-label="Open form actions"
            >
              <MoreVertical size={18} aria-hidden="true" />
            </button>

            {showMenu && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  backgroundColor: themeColors.card,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: '8px',
                  minWidth: '150px',
                  zIndex: 10,
                  boxShadow: 'rgba(0, 0, 0, 0.1) 0 4px 12px',
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit?.();
                    setShowMenu(false);
                  }}
                  style={{
                    width: '100%',
                    padding: `${spacing[2]} ${spacing[3]}`,
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: themeColors.text.primary,
                    fontFamily: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing[2],
                  }}
                >
                  <Pencil size={16} aria-hidden="true" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewResponses?.();
                    setShowMenu(false);
                  }}
                  style={{
                    width: '100%',
                    padding: `${spacing[2]} ${spacing[3]}`,
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: themeColors.text.primary,
                    fontFamily: 'inherit',
                    borderTop: `1px solid ${themeColors.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing[2],
                  }}
                >
                  <BarChart3 size={16} aria-hidden="true" />
                  View Responses
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.();
                    setShowMenu(false);
                  }}
                  style={{
                    width: '100%',
                    padding: `${spacing[2]} ${spacing[3]}`,
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: colors.error,
                    fontFamily: 'inherit',
                    borderTop: `1px solid ${themeColors.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing[2],
                  }}
                >
                  <Trash2 size={16} aria-hidden="true" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: spacing[3],
            borderTop: `1px solid ${themeColors.border}`,
          }}
        >
          <div>
            <p
              style={{
                fontSize: '12px',
                color: themeColors.text.tertiary,
                margin: 0,
                fontWeight: 600,
              }}
            >
              Responses
            </p>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: colors.primary,
                margin: 0,
              }}
            >
              {form.responseCount}
            </p>
          </div>

          <div>
            <p
              style={{
                fontSize: '12px',
                color: themeColors.text.tertiary,
                margin: 0,
              }}
            >
              Last updated
            </p>
            <p
              style={{
                fontSize: '12px',
                color: themeColors.text.secondary,
                margin: 0,
              }}
            >
              {timeAgo(new Date(form.updatedAt))}
            </p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

interface FormGridProps {
  forms: Form[];
  onEditForm?: (form: Form) => void;
  onDeleteForm?: (formId: string) => void;
  onViewResponses?: (form: Form) => void;
}

export function FormGrid({
  forms,
  onEditForm,
  onDeleteForm,
  onViewResponses,
}: FormGridProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  if (forms.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: spacing[12],
          color: themeColors.text.tertiary,
        }}
      >
        <p
          style={{
            fontSize: '18px',
            margin: 0,
            marginBottom: spacing[2],
            display: 'inline-flex',
            alignItems: 'center',
            gap: spacing[2],
          }}
        >
          <ClipboardList size={28} aria-hidden="true" />
          No forms yet
        </p>
        <p style={{ fontSize: '14px', margin: 0 }}>
          Create your first form to get started
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: spacing[4],
      }}
    >
      {forms.map(form => (
        <FormCard
          key={form.id}
          form={form}
          onEdit={() => onEditForm?.(form)}
          onDelete={() => onDeleteForm?.(form.id)}
          onViewResponses={() => onViewResponses?.(form)}
        />
      ))}
    </div>
  );
}
