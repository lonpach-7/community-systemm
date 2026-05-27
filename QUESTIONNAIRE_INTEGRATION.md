# Community Questionnaire - Integration Guide

This guide helps you integrate the Community Activity & Meeting Questionnaire module into your dashboard.

## Quick Start

### 1. Access the Questionnaire

The questionnaire is available at:
```
/dashboard/community-questionnaire
```

### 2. Add to Sidebar Navigation

Update your sidebar to include a link to the questionnaire. If you're using the Sidebar component, add this to your navigation items:

```typescript
// Example: In your Sidebar or Navigation component
const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'forms', label: 'My Forms', Icon: FileText },
  { id: 'templates', label: 'Templates', Icon: ClipboardList },
  { id: 'responses', label: 'Responses', Icon: TableProperties },
  { id: 'questionnaire', label: 'Community Questionnaire', Icon: ClipboardList }, // Add this
  { id: 'analytics', label: 'Analytics', Icon: BarChart3 },
  { id: 'settings', label: 'Settings', Icon: Settings },
];
```

### 3. Set Up Backend Integration

The questionnaire needs a backend to store submissions. Choose your preferred backend:

#### Option A: Firebase
```typescript
// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  // ... other config
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

Then in your page component:
```typescript
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const handleSubmit = async (data: CommunityQuestionnaireData) => {
  const docRef = await addDoc(collection(db, 'questionnaires'), {
    ...data,
    submittedAt: Timestamp.now(),
    status: 'submitted',
  });
  return docRef.id;
};
```

#### Option B: Supabase
```typescript
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

Then in your page component:
```typescript
import { supabase } from '@/lib/supabase';

const handleSubmit = async (data: CommunityQuestionnaireData) => {
  const { data: result, error } = await supabase
    .from('questionnaires')
    .insert([{
      community_info: data.communityInfo,
      submission_type: data.submissionType,
      activity_data: data.activity,
      meeting_data: data.meeting,
      submitted_at: new Date(),
      status: 'submitted',
    }]);
  
  if (error) throw error;
  return result;
};
```

#### Option C: REST API
```typescript
const handleSubmit = async (data: CommunityQuestionnaireData) => {
  const response = await fetch('/api/questionnaires', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) throw new Error('Failed to submit');
  return response.json();
};
```

### 4. Database Schema (if using Supabase/PostgreSQL)

```sql
-- Create questionnaires table
CREATE TABLE questionnaires (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  community_info JSONB NOT NULL,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('activity', 'meeting')),
  activity_data JSONB,
  meeting_data JSONB,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status TEXT DEFAULT 'submitted' CHECK (status IN ('draft', 'submitted', 'reviewed')),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX questionnaires_status_idx ON questionnaires(status);
CREATE INDEX questionnaires_created_by_idx ON questionnaires(created_by);
CREATE INDEX questionnaires_submission_type_idx ON questionnaires(submission_type);
```

### 5. Environment Variables

Create a `.env.local` file:
```
# Firebase (if using Firebase)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id

# Supabase (if using Supabase)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 6. Update Page Component

Update the `src/app/dashboard/community-questionnaire/page.tsx` with your chosen backend:

```typescript
'use client';

import React, { useState } from 'react';
import { CommunityQuestionnaireForm } from '@/components/forms/CommunityQuestionnaireForm';
import { CommunityQuestionnaireData } from '@/types/questionnaire';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import { supabase } from '@/lib/supabase'; // Your backend import

export default function CommunityQuestionnairePage() {
  const { isDark } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: CommunityQuestionnaireData) => {
    setIsLoading(true);
    try {
      // Submit to your backend
      const { data: result, error } = await supabase
        .from('questionnaires')
        .insert([{
          community_info: data.communityInfo,
          submission_type: data.submissionType,
          activity_data: data.activity,
          meeting_data: data.meeting,
          submitted_at: new Date(),
          status: 'submitted',
        }]);
      
      if (error) throw error;
      
      return result;
    } catch (error) {
      console.error('Error submitting questionnaire:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: themeColors.background, minHeight: '100vh' }}>
      <CommunityQuestionnaireForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
```

## Features

✓ **Multi-section form** - Community info → Submission type → Activity/Meeting sections
✓ **Conditional rendering** - Shows only relevant sections based on user selection
✓ **Form validation** - Real-time error checking and feedback
✓ **Responsive design** - Works on all device sizes
✓ **Theme support** - Automatically adapts to light/dark mode
✓ **Type-safe** - Full TypeScript support with interfaces
✓ **Reusable components** - Textarea, Select, and other inputs
✓ **Loading states** - Visual feedback during submission
✓ **Success/error messages** - Clear feedback to users

## File Locations

- **Main form component**: `src/components/forms/CommunityQuestionnaireForm.tsx`
- **Section components**: `src/components/forms/Section*.tsx`
- **Types**: `src/types/questionnaire.ts`
- **Constants**: `src/lib/questionnaire-constants.ts`
- **Page**: `src/app/dashboard/community-questionnaire/page.tsx`
- **Full documentation**: `QUESTIONNAIRE_GUIDE.md`

## Common Tasks

### Add a New Field to Community Info
1. Add field to `CommunityInfo` interface in `src/types/questionnaire.ts`
2. Add `<Input />` component in `SectionACommunityInfo.tsx`
3. Add validation in `CommunityQuestionnaireForm.tsx` handleSubmit method

### Add a New Program
1. Add to `PROGRAM_STRUCTURE` in `src/lib/questionnaire-constants.ts`
2. Add option values to `ProgramOption` type in `src/types/questionnaire.ts`

### Customize Styling
Edit the spacing, colors, and borders in the component files. All styling uses:
- `colors` from `src/lib/constants.ts`
- `spacing` from `src/lib/constants.ts`
- `useTheme()` hook for dark mode

### Add File Upload
Extend `ActivityResource` interface and add a file input component in the form sections.

## Testing the Form Locally

1. Navigate to `/dashboard/community-questionnaire`
2. Fill out all required fields
3. Click "Submit Questionnaire"
4. Check browser console for submission details
5. Verify data structure in your backend

## Troubleshooting

**Form not rendering?**
- Check that all component imports are correct
- Verify theme context is initialized
- Check browser console for errors

**Submission fails?**
- Verify backend configuration (Firebase/Supabase/API)
- Check network tab in browser DevTools
- Ensure all required environment variables are set
- Check backend error logs

**Styling looks broken?**
- Verify theme context is properly initialized
- Check that all constants are imported
- Clear browser cache and rebuild

**Form validation issues?**
- Check error messages displayed to user
- Verify required field validation logic in `CommunityQuestionnaireForm.tsx`
- Test with invalid inputs

## Next Steps

1. ✅ Set up your chosen backend
2. ✅ Configure environment variables
3. ✅ Update the page component with backend integration
4. ✅ Test form submission
5. ✅ Add to navigation/sidebar
6. ✅ Create responses viewing interface
7. ✅ Add analytics dashboard for submissions
8. ✅ Set up email notifications on submission

## API Endpoints (if using custom API)

### POST /api/questionnaires
Submit a new questionnaire

**Request:**
```json
{
  "communityInfo": { ... },
  "submissionType": "activity",
  "activity": { ... }
}
```

**Response:**
```json
{
  "id": "unique-id",
  "status": "submitted",
  "submittedAt": "2026-05-27T10:00:00Z"
}
```

### GET /api/questionnaires
Retrieve all submissions (with pagination)

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `status` - Filter by status (draft|submitted|reviewed)
- `submissionType` - Filter by type (activity|meeting)

### GET /api/questionnaires/:id
Get a specific submission

### PUT /api/questionnaires/:id
Update a submission (e.g., change status)

### DELETE /api/questionnaires/:id
Delete a submission

---

For detailed component documentation, see **QUESTIONNAIRE_GUIDE.md**
