// Community Activity & Meeting Questionnaire Types

export type SubmissionType = 'activity' | 'meeting';
export type ActivityType = 'planning' | 'reporting';
export type ProgramCategory = 
  | 'transformational-leadership'
  | 'spiritual-discipleship'
  | 'economic-productivity'
  | 'mentoring-next-generation'
  | 'responsible-citizenship';

export type ProgramOption = 
  // Transformational Leadership
  | 'shalom-groups'
  | 'leadership-development'
  | 'networking'
  // Spiritual Discipleship
  | 'pastors-growth'
  | 'church-spiritual-development'
  | 'community-leaders-conferences'
  // Economic Productivity
  | 'merry-go-round'
  | 'igas'
  | 'chips'
  | 'sacco'
  // Mentoring Next Generation
  | 'church-children-youth'
  | 'parenting-project'
  | 'school-outreach'
  // Responsible Citizenship
  | 'cifa-health'
  | 'legal-education'
  | 'civic-forums'
  | 'disaster-preparedness'
  | 'church-community-collaboration';

export type ResourceProvider = 'possibilities-africa' | 'self' | 'other';
export type ResourceAcquisition = 'possibilities-africa' | 'self' | 'other';

// Section A: Community Information
export interface CommunityInfo {
  catchmentArea: string;
  cmc: string;
  dateEstablished: string;
  communityName: string;
  numberOfShalomLeaders: string;
  leaderName: string;
  contactInformation: string;
}

// Section C: Activity/Event
export interface ActivityResource {
  facilitators?: string;
  materials?: string;
  funds?: string;
  equipment?: string;
  provider?: ResourceProvider;
  acquisitionMethod?: ResourceAcquisition;
}

export interface ActivityPlanning {
  whatYouPlanToDo: string;
  expectedOutcomes: string;
  resourcesNeeded: ActivityResource;
  howResourcesWillBeUsed: string;
}

export interface ActivityReporting {
  whatWasDone: string;
  outcomesAchieved: string;
  nextSteps: string;
  resourcesUtilized: ActivityResource;
}

export interface Activity {
  activityType: ActivityType;
  programCategory: ProgramCategory;
  programOption: ProgramOption;
  planning?: ActivityPlanning;
  reporting?: ActivityReporting;
}

// Section D: Meeting
export interface MeetingAttendee {
  name: string;
  role: string;
  signature?: string;
}

export interface MeetingPlanning {
  meetingTitle: string;
  dateTime: string;
  venue: string;
  agenda: string;
}

export interface MeetingMinutes {
  meetingTitle: string;
  agenda: string;
  keyTakeaways: string;
  followUpActions: string;
  attendanceList: MeetingAttendee[];
}

export interface Meeting {
  meetingType: 'planning' | 'minutes';
  planning?: MeetingPlanning;
  minutes?: MeetingMinutes;
}

// Main Questionnaire Form
export interface CommunityQuestionnaireData {
  id?: string;
  userDetails?: PublicUserDetails;
  communityInfo: CommunityInfo;
  submissionType: SubmissionType;
  activity?: Activity;
  meeting?: Meeting;
  uploadedFileUrls?: string[];
  submittedAt?: Date;
  createdBy?: string;
  status?: 'draft' | 'submitted' | 'reviewed';
}

export interface PublicUserDetails {
  name: string;
  email: string;
  phone: string;
}

export interface UploadedFileRecord {
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface StoredSubmission {
  id: string;
  userDetails: PublicUserDetails;
  communityInfo: CommunityInfo;
  sectionType: SubmissionType;
  formData: CommunityQuestionnaireData;
  uploadedFiles: UploadedFileRecord[];
  status: 'submitted' | 'reviewed';
  submittedAt: string;
}

// Program structure for selection UI
export type ProgramStructure = {
  [key in ProgramCategory]: {
    label: string;
    options: Array<{
      value: ProgramOption;
      label: string;
    }>;
  };
};
