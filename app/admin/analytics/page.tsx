import { AdminShell, MetricCard } from '@/src/components/admin/AdminShell';
import { AnalyticsCharts } from '@/src/components/admin/AnalyticsCharts';
import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions } from '@/src/lib/submission-store';

export default async function AdminAnalyticsPage() {
  await requireAdmin();
  const submissions = await getSubmissions();
  const communities = new Set(
    submissions.map((submission) => submission.communityInfo.communityName)
  ).size;
  const monthlyTotal = submissions.filter((submission) => {
    const submitted = new Date(submission.submittedAt);
    const now = new Date();
    return (
      submitted.getFullYear() === now.getFullYear() &&
      submitted.getMonth() === now.getMonth()
    );
  }).length;

  return (
    <AdminShell title="Analytics">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <MetricCard label="Total submissions" value={submissions.length} />
        <MetricCard label="Communities" value={communities} />
        <MetricCard label="This month" value={monthlyTotal} />
      </div>
      <AnalyticsCharts submissions={submissions} />
    </AdminShell>
  );
}
