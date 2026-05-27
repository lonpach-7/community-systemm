'use client';

import { StoredSubmission } from '@/types/questionnaire';

function Bar({ label, value, total }: { label: string; value: number; total: number }) {
  const width = total ? Math.max((value / total) * 100, 4) : 0;

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div style={{ height: 10, borderRadius: 999, background: '#e5e7eb', marginTop: 6 }}>
        <div
          style={{
            height: '100%',
            width: `${width}%`,
            borderRadius: 999,
            background: '#2563eb',
          }}
        />
      </div>
    </div>
  );
}

export function AnalyticsCharts({
  submissions,
}: {
  submissions: StoredSubmission[];
}) {
  const typeCounts = submissions.reduce<Record<string, number>>((acc, submission) => {
    acc[submission.sectionType] = (acc[submission.sectionType] || 0) + 1;
    return acc;
  }, {});

  const programCounts = submissions.reduce<Record<string, number>>((acc, submission) => {
    const program = submission.formData.activity?.programCategory;
    if (program) acc[program] = (acc[program] || 0) + 1;
    return acc;
  }, {});

  const monthlyCounts = submissions.reduce<Record<string, number>>((acc, submission) => {
    const month = submission.submittedAt.slice(0, 7);
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 16,
      }}
    >
      {[
        { title: 'Activity vs Meeting', data: typeCounts },
        { title: 'Program Distribution', data: programCounts },
        { title: 'Monthly Trends', data: monthlyCounts },
      ].map((chart) => (
        <section
          key={chart.title}
          style={{
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 18,
            boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
          }}
        >
          <h2 style={{ fontSize: 18, marginBottom: 16 }}>{chart.title}</h2>
          {Object.entries(chart.data).length ? (
            Object.entries(chart.data).map(([label, value]) => (
              <Bar
                key={label}
                label={label}
                value={value}
                total={submissions.length}
              />
            ))
          ) : (
            <p style={{ color: '#6b7280' }}>No data yet.</p>
          )}
        </section>
      ))}
    </div>
  );
}
