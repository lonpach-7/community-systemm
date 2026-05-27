import { ProgramStructure } from '@/types/questionnaire';

export const PROGRAM_STRUCTURE: ProgramStructure = {
  'transformational-leadership': {
    label: 'Transformational Leadership Development Program',
    options: [
      { value: 'shalom-groups', label: 'Shalom Groups' },
      { value: 'leadership-development', label: 'Leadership Development' },
      { value: 'networking', label: 'Networking' },
    ],
  },
  'spiritual-discipleship': {
    label: 'Spiritual Discipleship Program',
    options: [
      { value: 'pastors-growth', label: "Pastors' Biblical & Devotional Growth" },
      { value: 'church-spiritual-development', label: 'Church Spiritual Development' },
      { value: 'community-leaders-conferences', label: "Community Leaders' Conferences" },
    ],
  },
  'economic-productivity': {
    label: 'Economic Productivity Program',
    options: [
      { value: 'merry-go-round', label: 'Merry-Go-Round / Table Banking' },
      { value: 'igas', label: 'Income Generating Activities (IGAs)' },
      { value: 'chips', label: 'Community High Impact Projects (CHIPs)' },
      { value: 'sacco', label: 'SACCO' },
    ],
  },
  'mentoring-next-generation': {
    label: 'Mentoring the Next Generation',
    options: [
      { value: 'church-children-youth', label: "Church Children's & Youth Activities" },
      { value: 'parenting-project', label: 'Parenting Project' },
      { value: 'school-outreach', label: 'School Outreach' },
    ],
  },
  'responsible-citizenship': {
    label: 'Responsible Citizenship',
    options: [
      { value: 'cifa-health', label: 'CIFA Health Initiative' },
      { value: 'legal-education', label: 'Legal Education & Aid' },
      { value: 'civic-forums', label: 'Community Civic Forums' },
      { value: 'disaster-preparedness', label: 'Disaster Preparedness' },
      { value: 'church-community-collaboration', label: 'Church–Community Collaboration' },
    ],
  },
};

export const RESOURCE_PROVIDERS = [
  { value: 'possibilities-africa', label: 'Possibilities Africa' },
  { value: 'self', label: 'Self' },
  { value: 'other', label: 'Other' },
];

export const ACTIVITY_TYPES = [
  { value: 'planning', label: 'Planning an Activity/Event' },
  { value: 'reporting', label: 'Reporting an Activity/Event' },
];

export const SUBMISSION_TYPES = [
  { value: 'activity', label: 'Reporting / Planning an Activity or Event' },
  { value: 'meeting', label: 'Submitting Meeting Minutes / Planning a Meeting' },
];

export const MEETING_TYPES = [
  { value: 'planning', label: 'Meeting Planning' },
  { value: 'minutes', label: 'Meeting Minutes' },
];
