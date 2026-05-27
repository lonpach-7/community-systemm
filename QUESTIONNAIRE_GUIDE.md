# Community Activity & Meeting Questionnaire Module

This module provides a comprehensive form for collecting community activity, event planning, and meeting documentation within the dashboard.

## Overview

The questionnaire is a multi-section dynamic form with conditional rendering based on user selections. It's built with React, TypeScript, and follows the existing dashboard design system.

## Features

- **Multi-section form** with conditional rendering
- **Responsive design** using Tailwind CSS and existing theme system
- **Form validation** with error messaging
- **Type-safe** with comprehensive TypeScript interfaces
- **Reusable components** for consistent UI
- **Loading and success states** for better UX
- **Ready for backend integration** (Firebase, Supabase, etc.)

## File Structure

```
src/
├── types/
│   └── questionnaire.ts          # TypeScript interfaces and types
├── lib/
│   └── questionnaire-constants.ts # Constants for form options
└── components/forms/
    ├── CommunityQuestionnaireForm.tsx        # Main form component
    ├── SectionACommunityInfo.tsx             # Community info section
    ├── SectionBSubmissionType.tsx            # Submission type selector
    ├── ActivitySection.tsx                   # Activity/event section
    ├── ActivityPlanningForm.tsx              # Activity planning form
    ├── ActivityReportingForm.tsx             # Activity reporting form
    ├── MeetingSection.tsx                    # Meeting section
    ├── MeetingPlanningForm.tsx               # Meeting planning form
    ├── MeetingMinutesForm.tsx                # Meeting minutes form
    ├── ProgramSelector.tsx                   # Program category/option selector
    ├── Select.tsx                            # Custom select component
    └── Textarea.tsx                          # Custom textarea component

src/app/dashboard/
└── community-questionnaire/
    └── page.tsx                  # Page component for the questionnaire
```

## Form Structure

### Section A: Community Information (Always Visible)
Collects basic community details:
- Catchment Area
- CMC
- Date Established
- Community Name
- Number of Shalom Leaders
- Name of Community Leader Providing Information
- Contact Information

### Section B: Submission Type (Required Selector)
User selects ONE of:
1. **Reporting / Planning an Activity or Event**
2. **Submitting Meeting Minutes / Planning a Meeting**

Based on the selection, different form sections are shown.

### Section C: Activity / Event (Conditional - if Activity selected)
Contains:
- **Activity Type Selector**: Planning or Reporting
- **Program Selection**: Multi-level selector for programs and options
- **Activity Planning Fields**: What, why, how; expected outcomes; resources needed
- **Activity Reporting Fields**: What was done; outcomes; next steps; resources utilized

**Program Categories:**
1. Transformational Leadership Development Program
   - Shalom Groups
   - Leadership Development
   - Networking
2. Spiritual Discipleship Program
   - Pastors' Biblical & Devotional Growth
   - Church Spiritual Development
   - Community Leaders' Conferences
3. Economic Productivity Program
   - Merry-Go-Round / Table Banking
   - Income Generating Activities (IGAs)
   - Community High Impact Projects (CHIPs)
   - SACCO
4. Mentoring the Next Generation
   - Church Children's & Youth Activities
   - Parenting Project
   - School Outreach
5. Responsible Citizenship
   - CIFA Health Initiative
   - Legal Education & Aid
   - Community Civic Forums
   - Disaster Preparedness
   - Church–Community Collaboration

### Section D: Meeting Module (Conditional - if Meeting selected)
Contains:
- **Meeting Planning**: Title, date/time, venue, agenda
- **Meeting Minutes**: Title, agenda, key takeaways, follow-up actions, attendance list

## Usage

### Basic Integration

```tsx
import { CommunityQuestionnaireForm } from '@/components/forms/CommunityQuestionnaireForm';
import { CommunityQuestionnaireData } from '@/types/questionnaire';

export default function QuestionnairePage() {
  const handleSubmit = async (data: CommunityQuestionnaireData) => {
    // Send to your backend
    const response = await fetch('/api/questionnaires', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    return response.json();
  };

  return (
    <CommunityQuestionnaireForm onSubmit={handleSubmit} />
  );
}
```

### TypeScript Interfaces

```typescript
// Main form data structure
interface CommunityQuestionnaireData {
  id?: string;
  communityInfo: CommunityInfo;
  submissionType: SubmissionType; // 'activity' | 'meeting'
  activity?: Activity;
  meeting?: Meeting;
  submittedAt?: Date;
  createdBy?: string;
  status?: 'draft' | 'submitted' | 'reviewed';
}

// Community info section
interface CommunityInfo {
  catchmentArea: string;
  cmc: string;
  dateEstablished: string;
  communityName: string;
  numberOfShalomLeaders: string;
  leaderName: string;
  contactInformation: string;
}

// Activity submission
interface Activity {
  activityType: ActivityType; // 'planning' | 'reporting'
  programCategory: ProgramCategory;
  programOption: ProgramOption;
  planning?: ActivityPlanning;
  reporting?: ActivityReporting;
}

// Meeting submission
interface Meeting {
  meetingType: 'planning' | 'minutes';
  planning?: MeetingPlanning;
  minutes?: MeetingMinutes;
}
```

## Backend Integration

The form is designed to work with any backend. Here's an example setup:

### Firebase Integration Example

```typescript
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase'; // Your Firebase config

const handleSubmit = async (data: CommunityQuestionnaireData) => {
  const docRef = await addDoc(collection(db, 'questionnaires'), {
    ...data,
    submittedAt: Timestamp.now(),
    status: 'submitted',
  });
  
  return docRef.id;
};
```

### Supabase Integration Example

```typescript
import { supabase } from '@/lib/supabase';

const handleSubmit = async (data: CommunityQuestionnaireData) => {
  const { data: result, error } = await supabase
    .from('questionnaires')
    .insert([{
      ...data,
      submitted_at: new Date(),
      status: 'submitted',
    }]);
  
  if (error) throw error;
  return result;
};
```

## Customization

### Adding Custom Validation

Extend the validation in `CommunityQuestionnaireForm.tsx`:

```typescript
const validateForm = useCallback((): boolean => {
  const newErrors: Record<string, any> = {};
  
  // Add custom validation rules
  if (formData.communityInfo.numberOfShalomLeaders && 
      parseInt(formData.communityInfo.numberOfShalomLeaders) < 1) {
    newErrors.communityInfo = {
      numberOfShalomLeaders: 'Must have at least 1 leader'
    };
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
}, [formData]);
```

### Styling Customization

The form uses the theme from `ThemeContext`. To customize styling:

1. Modify theme colors in `src/lib/constants.ts`
2. Adjust spacing and borderRadius values
3. The form automatically adapts to light/dark mode

### Adding New Program Options

Edit `src/lib/questionnaire-constants.ts`:

```typescript
export const PROGRAM_STRUCTURE: ProgramStructure = {
  'your-new-program': {
    label: 'Your New Program',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
    ],
  },
  // ... other programs
};
```

## Data Persistence

The form maintains state internally. To persist data across page reloads, implement draft saving:

```typescript
// Save draft to localStorage
const saveDraft = (data: CommunityQuestionnaireData) => {
  localStorage.setItem('questionnaire_draft', JSON.stringify(data));
};

// Load draft from localStorage
const loadDraft = (): CommunityQuestionnaireData | null => {
  const saved = localStorage.getItem('questionnaire_draft');
  return saved ? JSON.parse(saved) : null;
};

// Use in component
const [initialData] = useState(() => loadDraft());

<CommunityQuestionnaireForm 
  initialData={initialData}
  onSubmit={handleSubmit}
/>
```

## Validation Rules

### Community Information
- All fields are required
- Contact information should be valid phone or email format

### Activity Section
- Activity type is required
- Program category and option are required
- Planning mode:
  - What you plan to do: required
  - Expected outcomes: required
  - How resources will be used: required
- Reporting mode:
  - What was done: required
  - Outcomes achieved: required
  - Next steps: required

### Meeting Section
- Meeting type is required
- Planning mode:
  - All basic fields required (title, date, venue, agenda)
- Minutes mode:
  - All fields required (title, agenda, takeaways, actions)
  - At least one attendee required in attendance list

## Accessibility

The form includes:
- Proper label associations
- Error messaging for form validation
- Required field indicators (*)
- Semantic HTML structure
- Keyboard navigation support
- Color contrast compliance

## Performance Considerations

- Form uses React hooks for state management (no unnecessary re-renders)
- Conditional rendering only loads needed sections
- Event handlers use useCallback for optimization
- Component memoization can be added if needed

## Known Limitations & Future Enhancements

- File uploads not currently supported (can be added)
- Offline mode not implemented
- Real-time collaboration not available
- Export to PDF functionality not included
- Multi-language support not implemented

These features can be added based on requirements.

## Testing

Example test structure (using Jest/React Testing Library):

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { CommunityQuestionnaireForm } from '@/components/forms/CommunityQuestionnaireForm';

describe('CommunityQuestionnaireForm', () => {
  it('renders all sections', () => {
    render(<CommunityQuestionnaireForm onSubmit={jest.fn()} />);
    expect(screen.getByText('Section A: Community Information')).toBeInTheDocument();
  });

  it('shows activity section when activity is selected', () => {
    render(<CommunityQuestionnaireForm onSubmit={jest.fn()} />);
    // Test conditional rendering
  });
});
```

## Troubleshooting

### Form not submitting
- Check validation errors in the error messages
- Ensure all required fields are filled
- Check browser console for any errors

### Styling issues
- Verify theme context is properly initialized
- Check that all constants are imported correctly
- Ensure Tailwind CSS is configured

### Type errors
- Run `npm run lint` to check TypeScript
- Verify all imports match the file structure
- Check that types are exported from questionnaire.ts

## Support & Documentation

For more details on:
- **Theme system**: See `src/context/ThemeContext.tsx`
- **UI components**: See `src/components/ui/`
- **Styling constants**: See `src/lib/constants.ts`
- **Existing patterns**: Review `src/components/forms/FormSettingsPanel.tsx`

---

**Last Updated**: May 2026
**Status**: Production Ready
