import { AdminShell, MetricCard } from '@/src/components/admin/AdminShell';
import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions } from '@/src/lib/submission-store';

export default async function AdminDashboardPage() {
  await requireAdmin();
  const submissions = await getSubmissions();
  const activityCount = submissions.filter((item) => item.sectionType === 'activity').length;
  const meetingCount = submissions.filter((item) => item.sectionType === 'meeting').length;
  const fileCount = submissions.reduce((total, item) => total + item.uploadedFiles.length, 0);
  const latest = submissions.slice(0, 5);

  return (
    <AdminShell title="Dashboard overview">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <MetricCard label="Total submissions" value={submissions.length} />
        <MetricCard label="Activity submissions" value={activityCount} />
        <MetricCard label="Meeting submissions" value={meetingCount} />
        <MetricCard label="Uploaded files" value={fileCount} />
      </div>

      <section
        style={{
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          padding: 18,
        }}
      >
        <h2 style={{ fontSize: 18, marginBottom: 14 }}>Recent submissions</h2>
        {latest.length ? (
          latest.map((submission) => (
            <div
              key={submission.id}
              style={{
                padding: '12px 0',
                borderBottom: '1px solid #f3f4f6',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <strong>{submission.communityInfo.communityName}</strong>
                <p style={{ color: '#6b7280', fontSize: 13 }}>
                  {submission.userDetails.name} submitted a {submission.sectionType}
                </p>
              </div>
              <time style={{ color: '#6b7280', fontSize: 13 }}>
                {new Date(submission.submittedAt).toLocaleString()}
              </time>
            </div>
          ))
        ) : (
          <p style={{ color: '#6b7280' }}>No public submissions yet.</p>
        )}
      </section>
    </AdminShell>
  );
}
