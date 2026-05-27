import { UploadedFileRecord } from '@/types/questionnaire';
import { createSupabaseServerClient } from '@/lib/supabaseClient';

const bucketName = 'uploads';
const allowedTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

function extensionFor(file: File) {
  const fromName = file.name.split('.').pop();
  if (fromName) return fromName.toLowerCase();

  if (file.type === 'application/pdf') return 'pdf';
  if (file.type.includes('word')) return 'docx';
  if (file.type.startsWith('image/')) return file.type.split('/')[1];

  return 'bin';
}

export async function saveUploadedFiles(files: File[]) {
  const supabase = createSupabaseServerClient();
  const saved: UploadedFileRecord[] = [];

  for (const file of files) {
    if (!file.size) continue;

    if (!allowedTypes.has(file.type)) {
      throw new Error(`${file.name} is not a supported upload type.`);
    }

    const id = crypto.randomUUID();
    const ext = extensionFor(file);
    const path = `public/${new Date().toISOString().slice(0, 10)}/${id}.${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    const { error } = await supabase.storage
      .from(bucketName)
      .upload(path, bytes, {
        contentType: file.type,
        upsert: false,
      });

    if (error) throw new Error(error.message);

    const { data } = supabase.storage.from(bucketName).getPublicUrl(path);

    saved.push({
      name: file.name,
      type: file.type,
      size: file.size,
      url: data.publicUrl,
    });
  }

  return saved;
}
