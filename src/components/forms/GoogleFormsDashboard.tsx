'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { colors, spacing, borderRadius, shadows, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Plus, Search, FileText } from 'lucide-react';

interface FormCard {
  id: string;
  title: string;
  description?: string;
  lastEdited?: string;
  responseCount?: number;
  thumbnail?: string;
}

interface GoogleFormsDashboardProps {
  forms?: FormCard[];
  onCreateForm?: () => void;
  onOpenForm?: (id: string) => void;
  onDeleteForm?: (id: string) => void;
  templates?: FormCard[];
}

export function GoogleFormsDashboard({
  forms = [],
  onCreateForm,
  onOpenForm,
  onDeleteForm,
  templates = [],
}: GoogleFormsDashboardProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredForms = forms.filter((form) =>
    form.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: themeColors.background,
        minHeight: '100vh',
        fontFamily: typography.font,
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: themeColors.card,
          borderBottom: `1px solid ${themeColors.border}`,
          padding: `${spacing[6]}`,
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1
            style={{
              fontSize: typography.sizes['3xl'],
              fontWeight: typography.weights.bold,
              color: themeColors.text.primary,
              marginBottom: spacing[6],
            }}
          >
            Forms
          </h1>

          {/* Search Bar */}
          <div style={{ display: 'flex', gap: spacing[3], alignItems: 'center' }}>
            <div
              style={{
                position: 'relative',
                flex: 1,
                maxWidth: '400px',
              }}
            >
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  left: spacing[3],
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: themeColors.text.secondary,
                  pointerEvents: 'none',
                }}
              />
              <input
                type="text"
                placeholder="Search forms"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: `${spacing[3]} ${spacing[4]} ${spacing[3]} ${spacing[10]}`,
                  fontSize: typography.sizes.base,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: borderRadius.md,
                  backgroundColor: themeColors.background,
                  color: themeColors.text.primary,
                  outline: 'none',
                  transition: 'all 200ms ease',
                  fontFamily: typography.font,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = colors.primary;
                  e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.primaryLight}`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = themeColors.border;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Create Button */}
            <button
              onClick={onCreateForm}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: spacing[2],
                padding: `${spacing[3]} ${spacing[6]}`,
                backgroundColor: colors.primary,
                border: 'none',
                borderRadius: borderRadius.md,
                color: '#FFFFFF',
                cursor: 'pointer',
                fontSize: typography.sizes.base,
                fontWeight: typography.weights.medium,
                transition: 'all 200ms ease',
                fontFamily: typography.font,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryHover;
                e.currentTarget.style.boxShadow = shadows.md;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.primary;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Plus size={20} />
              <span>Create</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: `${spacing[8]} ${spacing[6]}`,
        }}
      >
        {/* Recent Forms */}
        {filteredForms.length > 0 && (
          <>
            <h2
              style={{
                fontSize: typography.sizes.lg,
                fontWeight: typography.weights.semibold,
                color: themeColors.text.primary,
                marginBottom: spacing[4],
              }}
            >
              Recent Forms
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: spacing[6],
                marginBottom: spacing[12],
              }}
            >
              {filteredForms.map((form, index) => (
                <motion.div
                  key={form.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onOpenForm?.(form.id)}
                  style={{
                    backgroundColor: themeColors.card,
                    borderRadius: borderRadius.lg,
                    overflow: 'hidden',
                    boxShadow: shadows.md,
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = shadows.lg;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = shadows.md;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      height: '160px',
                      backgroundColor: form.thumbnail || colors.primaryLight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundImage: form.thumbnail ? `url(${form.thumbnail})` : 'none',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                    }}
                  >
                    {!form.thumbnail && (
                      <FileText size={48} color={colors.primary} />
                    )}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0)',
                        transition: 'background-color 200ms ease',
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div style={{ padding: spacing[4] }}>
                    <h3
                      style={{
                        fontSize: typography.sizes.base,
                        fontWeight: typography.weights.semibold,
                        color: themeColors.text.primary,
                        marginBottom: spacing[1],
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {form.title}
                    </h3>

                    {form.description && (
                      <p
                        style={{
                          fontSize: typography.sizes.sm,
                          color: themeColors.text.secondary,
                          marginBottom: spacing[3],
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {form.description}
                      </p>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: typography.sizes.xs,
                        color: themeColors.text.secondary,
                        borderTop: `1px solid ${themeColors.border}`,
                        paddingTop: spacing[3],
                      }}
                    >
                      <span>{form.lastEdited || 'Never edited'}</span>
                      <span>
                        {form.responseCount || 0}{' '}
                        {form.responseCount === 1 ? 'response' : 'responses'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Templates Section */}
        {templates.length > 0 && (
          <>
            <h2
              style={{
                fontSize: typography.sizes.lg,
                fontWeight: typography.weights.semibold,
                color: themeColors.text.primary,
                marginBottom: spacing[4],
              }}
            >
              Templates
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: spacing[6],
              }}
            >
              {templates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{
                    backgroundColor: themeColors.card,
                    borderRadius: borderRadius.lg,
                    overflow: 'hidden',
                    boxShadow: shadows.md,
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = shadows.lg;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = shadows.md;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      height: '160px',
                      backgroundColor: template.thumbnail || colors.primaryLight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundImage: template.thumbnail
                        ? `url(${template.thumbnail})`
                        : 'none',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    {!template.thumbnail && (
                      <FileText size={48} color={colors.primary} />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ padding: spacing[4] }}>
                    <h3
                      style={{
                        fontSize: typography.sizes.base,
                        fontWeight: typography.weights.semibold,
                        color: themeColors.text.primary,
                        marginBottom: spacing[1],
                      }}
                    >
                      {template.title}
                    </h3>

                    {template.description && (
                      <p
                        style={{
                          fontSize: typography.sizes.sm,
                          color: themeColors.text.secondary,
                        }}
                      >
                        {template.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {filteredForms.length === 0 && templates.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: `${spacing[16]} ${spacing[4]}`,
            }}
          >
            <FileText
              size={64}
              color={themeColors.text.tertiary}
              style={{ marginBottom: spacing[4], opacity: 0.5 }}
            />
            <h2
              style={{
                fontSize: typography.sizes.lg,
                fontWeight: typography.weights.semibold,
                color: themeColors.text.primary,
                marginBottom: spacing[2],
              }}
            >
              No forms yet
            </h2>
            <p
              style={{
                fontSize: typography.sizes.base,
                color: themeColors.text.secondary,
                marginBottom: spacing[6],
              }}
            >
              Create a new form to get started
            </p>
            <button
              onClick={onCreateForm}
              style={{
                padding: `${spacing[3]} ${spacing[6]}`,
                backgroundColor: colors.primary,
                border: 'none',
                borderRadius: borderRadius.md,
                color: '#FFFFFF',
                cursor: 'pointer',
                fontSize: typography.sizes.base,
                fontWeight: typography.weights.medium,
                transition: 'all 200ms ease',
                fontFamily: typography.font,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.primaryHover;
                e.currentTarget.style.boxShadow = shadows.md;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.primary;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Create Form
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
