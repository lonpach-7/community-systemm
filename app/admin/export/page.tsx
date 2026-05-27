import { AdminShell } from '@/src/components/admin/AdminShell';
import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions } from '@/src/lib/submission-store';

const exports = [
  { format: 'csv', label: 'Download CSV', detail: 'Best for spreadsheets and raw data.' },
  { format: 'excel', label: 'Download Excel', detail: 'Spreadsheet-compatible .xls export.' },
  { format: 'pdf', label: 'Download PDF', detail: 'Printable admin summary.' },
];

export default async function AdminExportPage() {
  await requireAdmin();
  const submissions = await getSubmissions();

  return (
    <AdminShell title="Export data">
      <p style={{ color: '#6b7280', marginBottom: 18 }}>
        Export all {submissions.length} questionnaire submissions.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}
      >
        {exports.map((item) => (
          <a
            key={item.format}
            href={`/api/export?format=${item.format}`}
            style={{
              display: 'block',
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: 8,
              padding: 18,
            }}
          >
            <strong style={{ color: '#2454d6' }}>{item.label}</strong>
            <p style={{ color: '#6b7280', marginTop: 8, fontSize: 14 }}>
              {item.detail}
            </p>
          </a>
        ))}
      </div>
    </AdminShell>
  );
}
