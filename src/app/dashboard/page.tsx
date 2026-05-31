'use client';

import React, { useState } from 'react';
import { BarChart3, FileText, Plus, TrendingUp, ClipboardList } from 'lucide-react';
import { spacing, colors } from '@/lib/constants';
import { TopBar, Sidebar } from '@/components/layout/Sidebar';
import { FormGrid } from '@/components/dashboard/FormGrid';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { Form } from '@/types';
import { generateId } from '@/lib/utils';

// Sample data
const mockForms: Form[] = [
  {
    id: '1',
    title: 'Customer Feedback Form',
    description: 'Collect feedback from our customers about their experience',
    fields: [],
    acceptResponses: true,
    emailCollection: false,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    responseCount: 45,
  },
  {
    id: '2',
    title: 'Event Registration',
    description: 'Register for our upcoming conference',
    fields: [],
    acceptResponses: true,
    emailCollection: true,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    responseCount: 128,
  },
  {
    id: '3',
    title: 'Product Survey',
    description: 'Help us improve by telling us what you think',
    fields: [],
    acceptResponses: true,
    emailCollection: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    responseCount: 23,
  },
  {
    id: '4',
    title: 'Job Application',
    description: 'Apply to join our team',
    fields: [],
    acceptResponses: true,
    emailCollection: true,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    responseCount: 8,
  },
];

export default function DashboardPage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [activeItem, setActiveItem] = useState('dashboard');
  const [forms, setForms] = useState<Form[]>(mockForms);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCreateForm = () => {
    const newForm: Form = {
      id: generateId(),
      title: 'Untitled Form',
      fields: [],
      acceptResponses: true,
      emailCollection: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      responseCount: 0,
    };
    window.location.href = `/forms/${newForm.id}`;
  };

  const handleEditForm = (form: Form) => {
    window.location.href = `/forms/${form.id}`;
  };

  const handleDeleteForm = (formId: string) => {
    if (confirm('Are you sure you want to delete this form?')) {
      setForms(forms.filter(f => f.id !== formId));
    }
  };

  const handleViewResponses = (form: Form) => {
    window.location.href = `/responses/${form.id}`;
  };

  return (
    <div className="app-shell" style={{ display: 'flex' }}>
      {/* Sidebar */}
      <Sidebar 
        activeItem={activeItem} 
        onItemClick={setActiveItem}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div
        className="dashboard-main"
        style={{
          flex: 1,
          marginLeft: '240px',
          backgroundColor: themeColors.background,
          minHeight: '100vh',
        }}
      >
        {/* Top Bar */}
        <TopBar
          onCreateForm={handleCreateForm}
          onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />

        {/* Page Content */}
        <div className="dashboard-content" style={{ padding: spacing[8] }}>
          {activeItem === 'dashboard' && (
            <>
              {/* Stats Section */}
              <div style={{ marginBottom: spacing[8] }}>
                <h2
                  style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: themeColors.text.primary,
                    margin: 0,
                    marginBottom: spacing[6],
                  }}
                >
                  Dashboard
                </h2>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: spacing[4],
                    marginBottom: spacing[8],
                  }}
                >
                  {[
                    { label: 'Total Responses', value: '204', Icon: BarChart3 },
                    { label: 'Active Forms', value: forms.length.toString(), Icon: FileText },
                    { label: 'Completion Rate', value: '87%', Icon: TrendingUp },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: themeColors.card,
                        borderRadius: '12px',
                        border: `1px solid ${themeColors.border}`,
                        padding: spacing[5],
                        boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
                      }}
                    >
                      <div
                        style={{ color: colors.primary, marginBottom: spacing[2] }}
                      >
                        <stat.Icon size={24} aria-hidden="true" />
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '12px',
                          color: themeColors.text.tertiary,
                          marginBottom: spacing[1],
                          fontWeight: 600,
                        }}
                      >
                        {stat.label}
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '28px',
                          fontWeight: 700,
                          color: colors.primary,
                        }}
                      >
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community Questionnaire Section */}
              <div
                style={{
                  backgroundColor: colors.primary,
                  borderRadius: '12px',
                  padding: spacing[5],
                  marginBottom: spacing[8],
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primaryDark;
                  e.currentTarget.style.boxShadow = '0 14px 28px -22px rgba(15, 23, 42, 0.55)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primary;
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => window.location.href = '/dashboard/community-questionnaire'}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: spacing[4],
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <h3
                      style={{
                        fontSize: 'clamp(18px, 5vw, 22px)',
                        fontWeight: 700,
                        margin: 0,
                        marginBottom: spacing[2],
                      }}
                    >
                      Community Activity & Meeting Questionnaire
                    </h3>
                    <p
                      style={{
                        fontSize: '14px',
                        margin: 0,
                        opacity: 0.9,
                      }}
                    >
                      Submit activities, plan events, or document meeting minutes
                    </p>
                  </div>
                  <div
                    style={{
                      minWidth: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '12px',
                      flexShrink: 0,
                    }}
                  >
                    <ClipboardList size={32} />
                  </div>
                </div>
              </div>

              {/* Forms Section */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: spacing[4],
                    gap: spacing[3],
                    flexWrap: 'wrap',
                  }}
                >
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      color: themeColors.text.primary,
                      margin: 0,
                    }}
                  >
                    My Forms
                  </h3>
                  <button
                    onClick={handleCreateForm}
                    style={{
                      padding: `${spacing[2]} ${spacing[4]}`,
                      backgroundColor: colors.primary,
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 600,
                      fontFamily: 'inherit',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: spacing[2],
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = colors.primaryDark;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = colors.primary;
                    }}
                  >
                    <Plus size={16} aria-hidden="true" />
                    <span style={{ display: 'inline' }}>New Form</span>
                  </button>
                </div>

                <FormGrid
                  forms={forms}
                  onEditForm={handleEditForm}
                  onDeleteForm={handleDeleteForm}
                  onViewResponses={handleViewResponses}
                />
              </div>
            </>
          )}

          {activeItem === 'forms' && (
            <FormGrid
              forms={forms}
              onEditForm={handleEditForm}
              onDeleteForm={handleDeleteForm}
              onViewResponses={handleViewResponses}
            />
          )}

          {activeItem === 'templates' && (
            <div style={{ color: themeColors.text.tertiary }}>
              Templates coming soon...
            </div>
          )}

          {activeItem === 'responses' && (
            <div style={{ color: themeColors.text.tertiary }}>
              Responses coming soon...
            </div>
          )}

          {activeItem === 'analytics' && (
            <div style={{ color: themeColors.text.tertiary }}>
              Analytics coming soon...
            </div>
          )}

          {activeItem === 'settings' && (
            <div style={{ color: themeColors.text.tertiary }}>
              Settings coming soon...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
