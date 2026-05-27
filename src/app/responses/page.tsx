'use client';

import React from 'react';
import { BarChart3, Clock3, Inbox, Timer } from 'lucide-react';
import { spacing, colors, borderRadius } from '@/lib/constants';
import { TopBar, Sidebar } from '@/components/layout/Sidebar';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

const mockResponses = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    submittedAt: new Date('2026-05-26T11:00:00+03:00'),
    data: { question_1: 'Great experience', question_2: 'Easy to use' },
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    submittedAt: new Date('2026-05-26T09:00:00+03:00'),
    data: { question_1: 'Good', question_2: 'Needs improvement' },
  },
];

export default function ResponsesPage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [activeItem, setActiveItem] = React.useState('responses');

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />

      <div
        style={{
          flex: 1,
          marginLeft: '260px',
          backgroundColor: themeColors.background,
          minHeight: '100vh',
        }}
      >
        <TopBar />

        <div style={{ padding: spacing[8], marginTop: spacing[4] }}>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: themeColors.text.primary,
              margin: 0,
              marginBottom: spacing[6],
            }}
          >
            Form Responses
          </h2>

          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: spacing[4],
              marginBottom: spacing[8],
            }}
          >
            {[
              { label: 'Total Responses', value: '24', Icon: BarChart3 },
              { label: 'Avg. Completion', value: '92%', Icon: Timer },
              { label: 'Last Response', value: '2h ago', Icon: Clock3 },
            ].map((stat, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: themeColors.card,
                  borderRadius: '12px',
                  border: `1px solid ${themeColors.border}`,
                  padding: spacing[4],
                }}
              >
                <div style={{ color: colors.primary, marginBottom: spacing[2] }}>
                  <stat.Icon size={24} aria-hidden="true" />
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '12px',
                    color: themeColors.text.tertiary,
                    marginBottom: spacing[1],
                  }}
                >
                  {stat.label}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: '24px',
                    fontWeight: 700,
                    color: colors.primary,
                  }}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Responses Table */}
          <div
            style={{
              backgroundColor: themeColors.card,
              borderRadius: borderRadius.md,
              border: `1px solid ${themeColors.border}`,
              overflow: 'hidden',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom: `1px solid ${themeColors.border}`,
                    backgroundColor: themeColors.hover,
                  }}
                >
                  <th
                    style={{
                      padding: spacing[4],
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: themeColors.text.primary,
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      padding: spacing[4],
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: themeColors.text.primary,
                    }}
                  >
                    Email
                  </th>
                  <th
                    style={{
                      padding: spacing[4],
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: themeColors.text.primary,
                    }}
                  >
                    Submitted
                  </th>
                  <th
                    style={{
                      padding: spacing[4],
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: themeColors.text.primary,
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockResponses.map((response) => (
                  <tr
                    key={response.id}
                    style={{
                      borderBottom: `1px solid ${themeColors.border}`,
                      transition: 'background-color 200ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = themeColors.hover;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <td
                      style={{
                        padding: spacing[4],
                        fontSize: '14px',
                        color: themeColors.text.primary,
                        fontWeight: 500,
                      }}
                    >
                      {response.name}
                    </td>
                    <td
                      style={{
                        padding: spacing[4],
                        fontSize: '14px',
                        color: themeColors.text.secondary,
                      }}
                    >
                      {response.email}
                    </td>
                    <td
                      style={{
                        padding: spacing[4],
                        fontSize: '14px',
                        color: themeColors.text.secondary,
                      }}
                    >
                      {response.submittedAt.toLocaleString()}
                    </td>
                    <td style={{ padding: spacing[4] }}>
                      <button
                        style={{
                          background: 'none',
                          border: 'none',
                          color: colors.primary,
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: 600,
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {mockResponses.length === 0 && (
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
                <Inbox size={28} aria-hidden="true" />
                No responses yet
              </p>
              <p style={{ fontSize: '14px', margin: 0 }}>
                Share your form to start collecting responses
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
