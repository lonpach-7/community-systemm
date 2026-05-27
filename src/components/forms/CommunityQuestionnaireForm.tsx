'use client';

import React, { useState, useCallback } from 'react';
import {
  CommunityQuestionnaireData,
  CommunityInfo,
  Activity,
  Meeting,
  SubmissionType,
  PublicUserDetails,
} from '@/types/questionnaire';
import { SectionACommunityInfo } from '@/components/forms/SectionACommunityInfo';
import { SectionBSubmissionType } from '@/components/forms/SectionBSubmissionType';
import { ActivitySection } from '@/components/forms/ActivitySection';
import { MeetingSection } from '@/components/forms/MeetingSection';
import { Button } from '@/components/ui/Button';
import { spacing, borderRadius, colors } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

interface CommunityQuestionnaireFormProps {
  initialData?: Partial<CommunityQuestionnaireData>;
  onSubmit?: (data: CommunityQuestionnaireData) => Promise<void>;
  isLoading?: boolean;
}

// Default empty states
const getDefaultCommunityInfo = (): CommunityInfo => ({
  catchmentArea: '',
  cmc: '',
  dateEstablished: '',
  communityName: '',
  numberOfShalomLeaders: '',
  leaderName: '',
  contactInformation: '',
});

const getDefaultActivity = (): Activity => ({
  activityType: 'planning',
  programCategory: '' as any,
  programOption: '' as any,
  planning: {
    whatYouPlanToDo: '',
    expectedOutcomes: '',
    resourcesNeeded: {
      facilitators: '',
      materials: '',
      funds: '',
      equipment: '',
      acquisitionMethod: undefined,
    },
    howResourcesWillBeUsed: '',
  },
  reporting: {
    whatWasDone: '',
    outcomesAchieved: '',
    nextSteps: '',
    resourcesUtilized: {
      facilitators: '',
      materials: '',
      funds: '',
      equipment: '',
      provider: undefined,
    },
  },
});

const getDefaultMeeting = (): Meeting => ({
  meetingType: 'planning',
  planning: {
    meetingTitle: '',
    dateTime: '',
    venue: '',
    agenda: '',
  },
  minutes: {
    meetingTitle: '',
    agenda: '',
    keyTakeaways: '',
    followUpActions: '',
    attendanceList: [],
  },
});

export function CommunityQuestionnaireForm({
  initialData,
  onSubmit,
  isLoading = false,
}: CommunityQuestionnaireFormProps) {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);

  // Initialize form data
  const [formData, setFormData] = useState<CommunityQuestionnaireData>({
    communityInfo: initialData?.communityInfo || getDefaultCommunityInfo(),
    submissionType: initialData?.submissionType || ('activity' as SubmissionType),
    activity: initialData?.activity || getDefaultActivity(),
    meeting: initialData?.meeting || getDefaultMeeting(),
  });

  const [errors, setErrors] = useState<Record<string, any>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userDetails, setUserDetails] = useState<PublicUserDetails>({
    name: initialData?.userDetails?.name || '',
    email: initialData?.userDetails?.email || '',
    phone: initialData?.userDetails?.phone || '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  // Validation logic
  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, any> = {};

    const userErrors: Partial<Record<keyof PublicUserDetails, string>> = {};
    if (!userDetails.name.trim()) userErrors.name = 'Name is required';
    if (!userDetails.email.trim()) userErrors.email = 'Email is required';
    if (!userDetails.phone.trim()) userErrors.phone = 'Phone is required';

    if (Object.keys(userErrors).length > 0) {
      newErrors.userDetails = userErrors;
    }

    // Validate Community Info
    const communityErrors: Record<string, string> = {};
    if (!formData.communityInfo.catchmentArea.trim())
      communityErrors.catchmentArea = 'Catchment area is required';
    if (!formData.communityInfo.cmc.trim()) communityErrors.cmc = 'CMC is required';
    if (!formData.communityInfo.dateEstablished.trim())
      communityErrors.dateEstablished = 'Date established is required';
    if (!formData.communityInfo.communityName.trim())
      communityErrors.communityName = 'Community name is required';
    if (!formData.communityInfo.numberOfShalomLeaders.trim())
      communityErrors.numberOfShalomLeaders = 'Number of leaders is required';
    if (!formData.communityInfo.leaderName.trim())
      communityErrors.leaderName = 'Leader name is required';
    if (!formData.communityInfo.contactInformation.trim())
      communityErrors.contactInformation = 'Contact information is required';

    if (Object.keys(communityErrors).length > 0) {
      newErrors.communityInfo = communityErrors;
    }

    // Validate Submission Type
    if (!formData.submissionType) {
      newErrors.submissionType = 'Please select a submission type';
    }

    // Validate Activity Section
    if (formData.submissionType === 'activity') {
      const activityErrors: Record<string, any> = {};

      if (!formData.activity?.activityType)
        activityErrors.activityType = 'Activity type is required';
      if (!formData.activity?.programCategory)
        activityErrors.programCategory = 'Program category is required';
      if (!formData.activity?.programOption)
        activityErrors.programOption = 'Program option is required';

      if (formData.activity?.activityType === 'planning') {
        const planningErrors: Record<string, string> = {};
        if (!formData.activity?.planning?.whatYouPlanToDo?.trim())
          planningErrors.whatYouPlanToDo = 'This field is required';
        if (!formData.activity?.planning?.expectedOutcomes?.trim())
          planningErrors.expectedOutcomes = 'This field is required';
        if (!formData.activity?.planning?.howResourcesWillBeUsed?.trim())
          planningErrors.howResourcesWillBeUsed = 'This field is required';

        if (Object.keys(planningErrors).length > 0) {
          activityErrors.planning = planningErrors;
        }
      }

      if (formData.activity?.activityType === 'reporting') {
        const reportingErrors: Record<string, string> = {};
        if (!formData.activity?.reporting?.whatWasDone?.trim())
          reportingErrors.whatWasDone = 'This field is required';
        if (!formData.activity?.reporting?.outcomesAchieved?.trim())
          reportingErrors.outcomesAchieved = 'This field is required';
        if (!formData.activity?.reporting?.nextSteps?.trim())
          reportingErrors.nextSteps = 'This field is required';

        if (Object.keys(reportingErrors).length > 0) {
          activityErrors.reporting = reportingErrors;
        }
      }

      if (Object.keys(activityErrors).length > 0) {
        newErrors.activity = activityErrors;
      }
    }

    // Validate Meeting Section
    if (formData.submissionType === 'meeting') {
      const meetingErrors: Record<string, any> = {};

      if (!formData.meeting?.meetingType)
        meetingErrors.meetingType = 'Meeting type is required';

      if (formData.meeting?.meetingType === 'planning') {
        const planningErrors: Record<string, string> = {};
        if (!formData.meeting?.planning?.meetingTitle?.trim())
          planningErrors.meetingTitle = 'Meeting title is required';
        if (!formData.meeting?.planning?.dateTime?.trim())
          planningErrors.dateTime = 'Date and time is required';
        if (!formData.meeting?.planning?.venue?.trim())
          planningErrors.venue = 'Venue is required';
        if (!formData.meeting?.planning?.agenda?.trim())
          planningErrors.agenda = 'Agenda is required';

        if (Object.keys(planningErrors).length > 0) {
          meetingErrors.planning = planningErrors;
        }
      }

      if (formData.meeting?.meetingType === 'minutes') {
        const minutesErrors: Record<string, string> = {};
        if (!formData.meeting?.minutes?.meetingTitle?.trim())
          minutesErrors.meetingTitle = 'Meeting title is required';
        if (!formData.meeting?.minutes?.agenda?.trim())
          minutesErrors.agenda = 'Agenda is required';
        if (!formData.meeting?.minutes?.keyTakeaways?.trim())
          minutesErrors.keyTakeaways = 'Key takeaways is required';
        if (!formData.meeting?.minutes?.followUpActions?.trim())
          minutesErrors.followUpActions = 'Follow-up actions is required';
        if (!formData.meeting?.minutes?.attendanceList?.length)
          minutesErrors.attendanceList = 'At least one attendee is required';

        if (Object.keys(minutesErrors).length > 0) {
          meetingErrors.minutes = minutesErrors;
        }
      }

      if (Object.keys(meetingErrors).length > 0) {
        newErrors.meeting = meetingErrors;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, userDetails]);

  // Handle form field changes
  const handleCommunityInfoChange = useCallback(
    (field: keyof CommunityInfo, value: string) => {
      setFormData((prev) => ({
        ...prev,
        communityInfo: {
          ...prev.communityInfo,
          [field]: value,
        },
      }));
    },
    []
  );

  const handleSubmissionTypeChange = useCallback((type: SubmissionType) => {
    setFormData((prev) => ({
      ...prev,
      submissionType: type,
    }));
  }, []);

  const handleActivityChange = useCallback(
    (field: keyof Activity, value: any) => {
      setFormData((prev) => ({
        ...prev,
        activity: {
          ...prev.activity!,
          [field]: value,
        },
      }));
    },
    []
  );

  const handleMeetingChange = useCallback(
    (field: keyof Meeting, value: any) => {
      setFormData((prev) => ({
        ...prev,
        meeting: {
          ...prev.meeting!,
          [field]: value,
        },
      }));
    },
    []
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!validateForm()) {
        setSubmitStatus('error');
        return;
      }

      try {
        setIsSubmitting(true);
        const submissionData: CommunityQuestionnaireData = {
          ...formData,
          userDetails,
          submittedAt: new Date(),
          status: 'submitted',
        };

        if (onSubmit) {
          await onSubmit(submissionData);
        } else {
          const body = new FormData();
          body.append('payload', JSON.stringify(submissionData));
          files.forEach((file) => body.append('files', file));

          const response = await fetch('/api/submissions', {
            method: 'POST',
            body,
          });

          if (!response.ok) {
            const result = await response.json().catch(() => null);
            throw new Error(result?.error || 'Unable to submit questionnaire.');
          }
        }

        setSubmitStatus('success');
        setFiles([]);
        setTimeout(() => setSubmitStatus('idle'), 3000);
      } catch (error) {
        console.error('Form submission error:', error);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } finally {
        setIsSubmitting(false);
      }
    },
    [files, formData, onSubmit, userDetails, validateForm]
  );

  const steps = [
    'Your details',
    'Community',
    'Submission type',
    formData.submissionType === 'meeting' ? 'Meeting' : 'Activity',
    'Files & submit',
  ];
  const progress = ((activeStep + 1) / steps.length) * 100;
  const isLastStep = activeStep === steps.length - 1;

  return (
    <form onSubmit={handleSubmit}>
      <div
        className="form-shell"
        style={{
          backgroundColor: themeColors.background,
          minHeight: '100vh',
        }}
      >
        <div
          className="form-container"
          style={{
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              marginBottom: spacing[2],
            }}
          >
            <p
              style={{
                color: colors.primary,
                fontSize: '13px',
                fontWeight: 700,
                margin: `0 0 ${spacing[2]} 0`,
              }}
            >
              Community reporting
            </p>
            <h1
              style={{
                fontSize: '28px',
                fontWeight: 700,
                color: themeColors.text.primary,
                margin: 0,
                marginBottom: spacing[2],
                lineHeight: 1.2,
              }}
            >
              Community Activity & Meeting Questionnaire
            </h1>
            <p
              style={{
                fontSize: '15px',
                color: themeColors.text.secondary,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Complete one section at a time. Your responses help the admin team review activities, plans, and meeting records clearly.
            </p>
          </div>

          <div
            style={{
              backgroundColor: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: borderRadius.lg,
              padding: spacing[4],
              margin: `${spacing[6]} 0`,
              boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))',
                gap: spacing[2],
                marginBottom: spacing[3],
              }}
            >
              {steps.map((step, index) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing[2],
                    color:
                      index === activeStep
                        ? colors.primary
                        : index < activeStep
                          ? themeColors.text.primary
                          : themeColors.text.tertiary,
                    fontSize: '13px',
                    fontWeight: index === activeStep ? 700 : 600,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: '0 0 auto',
                      backgroundColor:
                        index <= activeStep ? colors.primary : '#F3F4F6',
                      color: index <= activeStep ? '#FFFFFF' : themeColors.text.tertiary,
                      fontSize: '12px',
                    }}
                  >
                    {index + 1}
                  </span>
                  {step}
                </button>
              ))}
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: borderRadius.full,
                backgroundColor: '#E5E7EB',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${progress}%`,
                  backgroundColor: colors.primary,
                  borderRadius: borderRadius.full,
                }}
              />
            </div>
          </div>

        {activeStep === 0 && (
          <div
            className="form-section-card"
            style={{
              padding: spacing[6],
              border: `1px solid ${themeColors.border}`,
              borderRadius: borderRadius.lg,
              marginBottom: spacing[6],
              backgroundColor: themeColors.card,
            }}
          >
          <div
            style={{
              marginBottom: spacing[6],
              paddingBottom: spacing[4],
              borderBottom: `1px solid ${themeColors.border}`,
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: 600,
                color: themeColors.text.primary,
                margin: 0,
              }}
            >
              Public User Details
            </h2>
            <p
              style={{
                fontSize: '14px',
                color: themeColors.text.secondary,
                margin: `${spacing[2]} 0 0 0`,
              }}
            >
              No account is required. These details help the admin team follow up.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: spacing[4],
            }}
          >
            {[
              { field: 'name', label: 'Name', type: 'text' },
              { field: 'email', label: 'Email', type: 'email' },
              { field: 'phone', label: 'Phone', type: 'tel' },
            ].map((item) => (
              <label
                key={item.field}
                style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <span style={{ color: themeColors.text.primary, fontWeight: 600 }}>
                  {item.label} <span style={{ color: colors.error }}>*</span>
                </span>
                <input
                  type={item.type}
                  value={userDetails[item.field as keyof PublicUserDetails]}
                  onChange={(event) =>
                    setUserDetails((current) => ({
                      ...current,
                      [item.field]: event.target.value,
                    }))
                  }
                  style={{
                    padding: spacing[3],
                    borderRadius: borderRadius.md,
                    border: `1px solid ${
                      errors.userDetails?.[item.field] ? colors.error : themeColors.border
                    }`,
                    backgroundColor: themeColors.card,
                    color: themeColors.text.primary,
                  }}
                />
                {errors.userDetails?.[item.field] && (
                  <span style={{ color: colors.error, fontSize: '13px' }}>
                    {errors.userDetails[item.field]}
                  </span>
                )}
              </label>
            ))}
          </div>
          </div>
        )}

        {/* Sections */}
        {activeStep === 1 && (
          <SectionACommunityInfo
            data={formData.communityInfo}
            onChange={handleCommunityInfoChange}
            errors={errors.communityInfo}
          />
        )}

        {activeStep === 2 && (
          <SectionBSubmissionType
            value={formData.submissionType}
            onChange={handleSubmissionTypeChange}
            error={errors.submissionType}
          />
        )}

        {/* Activity Section - Conditional */}
        {activeStep === 3 && formData.submissionType === 'activity' && (
          <ActivitySection
            data={formData.activity!}
            onChange={handleActivityChange}
            errors={errors.activity}
          />
        )}

        {/* Meeting Section - Conditional */}
        {activeStep === 3 && formData.submissionType === 'meeting' && (
          <MeetingSection
            data={formData.meeting!}
            onChange={handleMeetingChange}
            errors={errors.meeting}
          />
        )}

        {activeStep === 4 && (
          <div
            className="form-section-card"
            style={{
              padding: spacing[6],
              border: `1px dashed ${themeColors.border}`,
              borderRadius: borderRadius.lg,
              marginBottom: spacing[6],
              backgroundColor: themeColors.card,
            }}
          >
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: themeColors.text.primary,
              margin: 0,
              marginBottom: spacing[2],
            }}
          >
            Supporting Files
          </h2>
          <p
            style={{
              color: themeColors.text.tertiary,
              fontSize: '14px',
              margin: `0 0 ${spacing[4]} 0`,
            }}
          >
            Upload PDF, DOCX, DOC, or image files.
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx,image/*"
            onChange={(event) => setFiles(Array.from(event.target.files || []))}
            style={{
              padding: spacing[3],
              borderRadius: borderRadius.md,
              border: `1px solid ${themeColors.border}`,
              color: themeColors.text.primary,
              width: '100%',
            }}
          />
          {files.length > 0 && (
            <ul style={{ marginTop: spacing[3], color: themeColors.text.secondary }}>
              {files.map((file) => (
                <li key={`${file.name}-${file.size}`}>{file.name}</li>
              ))}
            </ul>
          )}
          </div>
        )}

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div
            style={{
              padding: spacing[4],
              marginBottom: spacing[6],
              backgroundColor: `${colors.success}15`,
              border: `1px solid ${colors.success}`,
              borderRadius: borderRadius.md,
              color: colors.success,
              fontSize: '16px',
              fontWeight: 500,
            }}
          >
            ✓ Form submitted successfully!
          </div>
        )}

        {submitStatus === 'error' && (
          <div
            style={{
              padding: spacing[4],
              marginBottom: spacing[6],
              backgroundColor: `${colors.error}15`,
              border: `1px solid ${colors.error}`,
              borderRadius: borderRadius.md,
              color: colors.error,
              fontSize: '16px',
              fontWeight: 500,
            }}
          >
            ✗ Please correct the errors above and try again.
          </div>
        )}

        {/* Submit Buttons */}
        <div
          className="sticky-form-actions"
          style={{
            display: 'flex',
            gap: spacing[4],
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Button
            type="button"
            variant="secondary"
            size="lg"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((step) => Math.max(0, step - 1))}
          >
            Back
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => {
              setFormData({
                communityInfo: getDefaultCommunityInfo(),
                submissionType: 'activity',
                activity: getDefaultActivity(),
                meeting: getDefaultMeeting(),
              });
              setErrors({});
              setSubmitStatus('idle');
              setUserDetails({ name: '', email: '', phone: '' });
              setFiles([]);
              setActiveStep(0);
            }}
          >
            Clear Form
          </Button>

          {isLastStep ? (
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading || isSubmitting}
            >
              {isLoading || isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => setActiveStep((step) => Math.min(steps.length - 1, step + 1))}
            >
              Continue
            </Button>
          )}
        </div>
        </div>
      </div>
    </form>
  );
}
