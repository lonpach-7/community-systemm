import {
  CommunityInfo,
  CommunityQuestionnaireData,
  StoredSubmission,
  UploadedFileRecord,
} from '@/types/questionnaire';
import {
  createSupabaseServerClient,
  ResponseRow,
} from '@/lib/supabaseClient';
import { readAdminSession } from '@/lib/admin-auth';

function rowToSubmission(row: ResponseRow): StoredSubmission {
  const formData = row.form_data as unknown as CommunityQuestionnaireData;

  return {
    id: row.id,
    userDetails: {
      name: row.name,
      email: row.email,
      phone: row.phone,
    },
    communityInfo: row.community_info as unknown as CommunityInfo,
    sectionType: row.section,
    formData: {
      ...formData,
      id: row.id,
      submittedAt: new Date(row.created_at),
      status: formData.status || 'submitted',
    },
    uploadedFiles: row.files as unknown as UploadedFileRecord[],
    status: formData.status === 'reviewed' ? 'reviewed' : 'submitted',
    submittedAt: row.created_at,
  };
}

function submissionToInsert(submission: StoredSubmission) {
  return {
    id: submission.id,
    name: submission.userDetails.name,
    email: submission.userDetails.email,
    phone: submission.userDetails.phone,
    section: submission.sectionType,
    activity_type: submission.formData.activity?.activityType || null,
    meeting_type: submission.formData.meeting?.meetingType || null,
    community_info: submission.communityInfo,
    form_data: submission.formData,
    files: submission.uploadedFiles,
    created_at: submission.submittedAt,
  };
}

export async function getSubmissions(): Promise<StoredSubmission[]> {
  const session = await readAdminSession();
  const supabase = createSupabaseServerClient(session?.accessToken);
  const { data, error } = await supabase
    .from('responses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  return ((data || []) as ResponseRow[]).map(rowToSubmission);
}

export async function saveSubmission(
  submission: StoredSubmission
): Promise<StoredSubmission> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from('responses')
    .insert(submissionToInsert(submission))
    .select('*')
    .single();

  if (error) throw new Error(error.message);

  return rowToSubmission(data as ResponseRow);
}

export async function updateSubmissionStatus(
  id: string,
  status: StoredSubmission['status']
) {
  const session = await readAdminSession();
  const supabase = createSupabaseServerClient(session?.accessToken);
  const { data: existing, error: fetchError } = await supabase
    .from('responses')
    .select('form_data')
    .eq('id', id)
    .single();

  if (fetchError) throw new Error(fetchError.message);

  const formData = {
    ...((existing?.form_data || {}) as CommunityQuestionnaireData),
    status,
  };

  const { error } = await supabase
    .from('responses')
    .update({ form_data: formData })
    .eq('id', id);

  if (error) throw new Error(error.message);
}
