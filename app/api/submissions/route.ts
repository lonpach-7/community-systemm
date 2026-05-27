import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions, saveSubmission } from '@/src/lib/submission-store';
import { saveUploadedFiles } from '@/src/lib/upload-storage';
import {
  CommunityQuestionnaireData,
  PublicUserDetails,
  StoredSubmission,
} from '@/src/types/questionnaire';

export const runtime = 'nodejs';

export async function GET() {
  await requireAdmin();
  return Response.json(await getSubmissions());
}

export async function POST(request: Request) {
  try {
    const body = await request.formData();
    const rawPayload = body.get('payload');

    if (typeof rawPayload !== 'string') {
      return Response.json({ error: 'Missing form payload.' }, { status: 400 });
    }

    const payload = JSON.parse(rawPayload) as CommunityQuestionnaireData & {
      userDetails?: PublicUserDetails;
    };

    if (!payload.userDetails?.name || !payload.userDetails?.email) {
      return Response.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    const files = body
      .getAll('files')
      .filter((file): file is File => file instanceof File);
    const uploadedFiles = await saveUploadedFiles(files);
    const id = crypto.randomUUID();
    const submittedAt = new Date().toISOString();

    const submission: StoredSubmission = {
      id,
      userDetails: payload.userDetails,
      communityInfo: payload.communityInfo,
      sectionType: payload.submissionType,
      formData: {
        ...payload,
        id,
        uploadedFileUrls: uploadedFiles.map((file) => file.url),
        submittedAt: new Date(submittedAt),
        status: 'submitted',
      },
      uploadedFiles,
      status: 'submitted',
      submittedAt,
    };

    await saveSubmission(submission);

    return Response.json({ submission });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to save submission.';
    return Response.json({ error: message }, { status: 400 });
  }
}
