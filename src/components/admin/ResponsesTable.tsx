'use client';

import { useMemo, useState } from 'react';
import { StoredSubmission } from '@/types/questionnaire';

export function ResponsesTable({
  submissions,
}: {
  submissions: StoredSubmission[];
}) {
  const [type, setType] = useState('');
  const [community, setCommunity] = useState('');
  const [program, setProgram] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filtered = useMemo(
    () =>
      submissions.filter((submission) => {
        const activityProgram = submission.formData.activity?.programCategory || '';
        const submittedAt = submission.submittedAt.slice(0, 10);
        return (
          (!type || submission.sectionType === type) &&
          (!community ||
            submission.communityInfo.communityName
              .toLowerCase()
              .includes(community.toLowerCase())) &&
          (!program || activityProgram === program) &&
          (!startDate || submittedAt >= startDate) &&
          (!endDate || submittedAt <= endDate)
        );
      }),
    [community, endDate, program, startDate, submissions, type]
  );

  const inputStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    padding: '10px 12px',
    background: '#ffffff',
    color: '#111827',
  };

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <input
          type="date"
          value={startDate}
          onChange={(event) => setStartDate(event.target.value)}
          style={inputStyle}
          aria-label="Filter by start date"
        />
        <input
          type="date"
          value={endDate}
          onChange={(event) => setEndDate(event.target.value)}
          style={inputStyle}
          aria-label="Filter by end date"
        />
        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          style={inputStyle}
          aria-label="Filter by type"
        >
          <option value="">All types</option>
          <option value="activity">Activity</option>
          <option value="meeting">Meeting</option>
        </select>
        <input
          value={community}
          onChange={(event) => setCommunity(event.target.value)}
          placeholder="Community"
          style={inputStyle}
        />
        <select
          value={program}
          onChange={(event) => setProgram(event.target.value)}
          style={inputStyle}
          aria-label="Filter by program"
        >
          <option value="">All programs</option>
          <option value="transformational-leadership">Transformational Leadership</option>
          <option value="spiritual-discipleship">Spiritual Discipleship</option>
          <option value="economic-productivity">Economic Productivity</option>
          <option value="mentoring-next-generation">Mentoring Next Generation</option>
          <option value="responsible-citizenship">Responsible Citizenship</option>
        </select>
      </div>

      <div
        style={{
          overflowX: 'auto',
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 12,
          boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 920 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              {['Date', 'Name', 'Community', 'Type', 'Program', 'Files', 'Status'].map(
                (heading) => (
                  <th
                    key={heading}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      color: '#6b7280',
                      fontSize: 12,
                      textTransform: 'uppercase',
                      letterSpacing: 0,
                    }}
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((submission) => (
              <tr key={submission.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: 12 }}>
                  {new Date(submission.submittedAt).toLocaleDateString()}
                </td>
                <td style={{ padding: 12 }}>{submission.userDetails.name}</td>
                <td style={{ padding: 12 }}>{submission.communityInfo.communityName}</td>
                <td style={{ padding: 12 }}>{submission.sectionType}</td>
                <td style={{ padding: 12 }}>
                  {submission.formData.activity?.programCategory ||
                    submission.formData.meeting?.meetingType ||
                    '-'}
                </td>
                <td style={{ padding: 12 }}>
                  {submission.uploadedFiles.length ? (
                    submission.uploadedFiles.map((file) => (
                      <a
                        key={file.url}
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#2563eb', display: 'block' }}
                      >
                        {file.name}
                      </a>
                    ))
                  ) : (
                    '-'
                  )}
                </td>
                <td style={{ padding: 12 }}>{submission.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
