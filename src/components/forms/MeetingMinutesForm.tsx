'use client';

import React, { useCallback, useState } from 'react';
import { MeetingMinutes, MeetingAttendee } from '@/types/questionnaire';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/forms/Textarea';
import { Button } from '@/components/ui/Button';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface MeetingMinutesFormProps {
  data: MeetingMinutes;
  onChange: (field: keyof MeetingMinutes, value: any) => void;
  errors?: Partial<Record<keyof MeetingMinutes, string>>;
}

export function MeetingMinutesForm({
  data,
  onChange,
  errors = {},
}: MeetingMinutesFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [newAttendee, setNewAttendee] = useState<MeetingAttendee>({
    name: '',
    role: '',
    signature: '',
  });

  const handleInputChange = useCallback(
    (field: keyof Omit<MeetingMinutes, 'attendanceList'>) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(field, e.target.value);
      },
    [onChange]
  );

  const handleAddAttendee = useCallback(() => {
    if (newAttendee.name && newAttendee.role) {
      onChange('attendanceList', [...data.attendanceList, newAttendee]);
      setNewAttendee({ name: '', role: '', signature: '' });
    }
  }, [newAttendee, data.attendanceList, onChange]);

  const handleRemoveAttendee = useCallback(
    (index: number) => {
      onChange(
        'attendanceList',
        data.attendanceList.filter((_, i) => i !== index)
      );
    },
    [data.attendanceList, onChange]
  );

  const handleAttendeeChange = useCallback(
    (field: keyof MeetingAttendee) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewAttendee({
          ...newAttendee,
          [field]: e.target.value,
        });
      },
    [newAttendee]
  );

  return (
    <div
      style={{
        padding: spacing[6],
        border: `1px solid ${themeColors.border}`,
        borderRadius: borderRadius.lg,
        backgroundColor: themeColors.hover,
      }}
    >
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: themeColors.text.primary,
          marginBottom: spacing[4],
        }}
      >
        Meeting Minutes Details
      </h3>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacing[4],
        }}
      >
        {/* Basic Info */}
        <Input
          label="Meeting Title"
          placeholder="Enter meeting title"
          value={data.meetingTitle}
          onChange={handleInputChange('meetingTitle')}
          error={errors.meetingTitle}
          required
        />

        <Textarea
          label="Agenda"
          placeholder="Enter the meeting agenda..."
          value={data.agenda}
          onChange={handleInputChange('agenda')}
          error={errors.agenda}
          required
        />

        <Textarea
          label="Key Takeaways"
          placeholder="Summarize the key takeaways from the meeting..."
          value={data.keyTakeaways}
          onChange={handleInputChange('keyTakeaways')}
          error={errors.keyTakeaways}
          required
        />

        <Textarea
          label="Follow-up Actions"
          placeholder="Describe actions to be taken following this meeting..."
          value={data.followUpActions}
          onChange={handleInputChange('followUpActions')}
          error={errors.followUpActions}
          required
        />

        {/* Attendance List */}
        <div
          style={{
            padding: spacing[4],
            border: `1px solid ${themeColors.border}`,
            borderRadius: borderRadius.md,
            backgroundColor: themeColors.card,
          }}
        >
          <h4
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: themeColors.text.primary,
              margin: 0,
              marginBottom: spacing[4],
            }}
          >
            Attendance List
          </h4>

          {/* Add Attendee */}
          <div
            style={{
              padding: spacing[4],
              marginBottom: spacing[4],
              border: `1px dashed ${themeColors.border}`,
              borderRadius: borderRadius.md,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: spacing[3],
                marginBottom: spacing[3],
              }}
            >
              <Input
                label="Name"
                placeholder="Attendee name"
                value={newAttendee.name}
                onChange={handleAttendeeChange('name')}
              />

              <Input
                label="Role"
                placeholder="Attendee role"
                value={newAttendee.role}
                onChange={handleAttendeeChange('role')}
              />

              <Input
                label="Signature"
                placeholder="Attendee signature (optional)"
                value={newAttendee.signature || ''}
                onChange={handleAttendeeChange('signature')}
              />
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={handleAddAttendee}
              disabled={!newAttendee.name || !newAttendee.role}
            >
              Add Attendee
            </Button>
          </div>

          {/* Attendance Table */}
          {data.attendanceList.length > 0 && (
            <div
              style={{
                overflowX: 'auto',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '14px',
                }}
              >
                <thead>
                  <tr
                    style={{
                      backgroundColor: themeColors.hover,
                      borderBottom: `2px solid ${themeColors.border}`,
                    }}
                  >
                    <th
                      style={{
                        padding: spacing[3],
                        textAlign: 'left',
                        fontWeight: 600,
                        color: themeColors.text.primary,
                      }}
                    >
                      Name
                    </th>
                    <th
                      style={{
                        padding: spacing[3],
                        textAlign: 'left',
                        fontWeight: 600,
                        color: themeColors.text.primary,
                      }}
                    >
                      Role
                    </th>
                    <th
                      style={{
                        padding: spacing[3],
                        textAlign: 'left',
                        fontWeight: 600,
                        color: themeColors.text.primary,
                      }}
                    >
                      Signature
                    </th>
                    <th
                      style={{
                        padding: spacing[3],
                        textAlign: 'center',
                        fontWeight: 600,
                        color: themeColors.text.primary,
                      }}
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.attendanceList.map((attendee, index) => (
                    <tr
                      key={index}
                      style={{
                        borderBottom: `1px solid ${themeColors.border}`,
                      }}
                    >
                      <td
                        style={{
                          padding: spacing[3],
                          color: themeColors.text.primary,
                        }}
                      >
                        {attendee.name}
                      </td>
                      <td
                        style={{
                          padding: spacing[3],
                          color: themeColors.text.primary,
                        }}
                      >
                        {attendee.role}
                      </td>
                      <td
                        style={{
                          padding: spacing[3],
                          color: themeColors.text.primary,
                        }}
                      >
                        {attendee.signature || '—'}
                      </td>
                      <td
                        style={{
                          padding: spacing[3],
                          textAlign: 'center',
                        }}
                      >
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleRemoveAttendee(index)}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
