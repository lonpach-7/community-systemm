import { requireAdmin } from '@/src/lib/admin-auth';
import { getSubmissions } from '@/src/lib/submission-store';
import { StoredSubmission } from '@/src/types/questionnaire';

export const runtime = 'nodejs';

function rows(submissions: StoredSubmission[]) {
  return submissions.map((submission) => ({
    id: submission.id,
    submittedAt: submission.submittedAt,
    name: submission.userDetails.name,
    email: submission.userDetails.email,
    phone: submission.userDetails.phone,
    community: submission.communityInfo.communityName,
    catchmentArea: submission.communityInfo.catchmentArea,
    type: submission.sectionType,
    program:
      submission.formData.activity?.programCategory ||
      submission.formData.meeting?.meetingType ||
      '',
    files: submission.uploadedFiles.map((file) => file.url).join(' | '),
  }));
}

function csvEscape(value: unknown) {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
}

function csv(submissions: StoredSubmission[]) {
  const data = rows(submissions);
  const headers = Object.keys(data[0] || {
    id: '',
    submittedAt: '',
    name: '',
    email: '',
    phone: '',
    community: '',
    catchmentArea: '',
    type: '',
    program: '',
    files: '',
  });

  return [
    headers.map(csvEscape).join(','),
    ...data.map((row) =>
      headers.map((header) => csvEscape(row[header as keyof typeof row])).join(',')
    ),
  ].join('\n');
}

function htmlTable(submissions: StoredSubmission[]) {
  const data = rows(submissions);
  const headers = Object.keys(data[0] || {});
  const cells = data
    .map(
      (row) =>
        `<tr>${headers
          .map((header) => `<td>${String(row[header as keyof typeof row] ?? '')}</td>`)
          .join('')}</tr>`
    )
    .join('');

  return `<!doctype html><html><body><table><thead><tr>${headers
    .map((header) => `<th>${header}</th>`)
    .join('')}</tr></thead><tbody>${cells}</tbody></table></body></html>`;
}

function simplePdf(submissions: StoredSubmission[]) {
  const lines = [
    'Community Questionnaire Export',
    `Generated: ${new Date().toISOString()}`,
    '',
    ...rows(submissions).flatMap((row) => [
      `${row.submittedAt} | ${row.community} | ${row.name} | ${row.type}`,
      `Contact: ${row.email} ${row.phone}`,
      '',
    ]),
  ];
  const text = lines.join('\n').replace(/[()\\]/g, '\\$&');
  const stream = `BT /F1 11 Tf 48 780 Td 13 TL (${text.replaceAll('\n', ') Tj T* (')}) Tj ET`;
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `5 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const object of objects) {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
    .join('');
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

export async function GET(request: Request) {
  await requireAdmin();
  const submissions = await getSubmissions();
  const format = new URL(request.url).searchParams.get('format') || 'csv';

  if (format === 'excel') {
    return new Response(htmlTable(submissions), {
      headers: {
        'Content-Type': 'application/vnd.ms-excel',
        'Content-Disposition': 'attachment; filename="community-submissions.xls"',
      },
    });
  }

  if (format === 'pdf') {
    return new Response(simplePdf(submissions), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="community-submissions.pdf"',
      },
    });
  }

  return new Response(csv(submissions), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="community-submissions.csv"',
    },
  });
}
