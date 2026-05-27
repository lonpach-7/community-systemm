import { AdminShell } from '@/src/components/admin/AdminShell';
import { ResponsesTable } from '@/src/components/admin/ResponsesTable';
import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions } from '@/src/lib/submission-store';

export default async function AdminResponsesPage() {
  await requireAdmin();
  const submissions = await getSubmissions();

  return (
    <AdminShell title="Responses">
      <ResponsesTable submissions={submissions} />
    </AdminShell>
  );
}
