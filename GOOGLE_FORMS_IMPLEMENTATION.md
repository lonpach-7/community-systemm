# Google Forms Inspired UI - Implementation Guide

## Overview

A complete redesign of your form UI inspired by Google Forms with a modern, minimal, professional aesthetic featuring:

- **Purple color palette** (#673AB7 primary)
- **Soft material-style design** with subtle shadows and rounded corners
- **Responsive layout** optimized for desktop, tablet, and mobile
- **Smooth animations** using Framer Motion
- **Component-based architecture** for easy customization
- **Dark mode support** built-in

## New Components

### 1. **GoogleFormsLayout**
Main wrapper component that combines all elements into a cohesive form.

```tsx
<GoogleFormsLayout
  formTitle="My Form"
  formDescription="Form description here"
  onPublish={() => handlePublish()}
  isEditable={true}
>
  {/* Your questions go here */}
</GoogleFormsLayout>
```

### 2. **GoogleFormsTopNav**
Sticky top navigation bar with form title, preview, settings, and publish buttons.

**Features:**
- Editable form title
- Preview button
- Settings button
- Publish/Send button
- User avatar placeholder

### 3. **GoogleFormsHeader**
Large form header with title and description inputs.

**Features:**
- Large title input
- Description textarea
- Purple top border accent
- Soft shadow

### 4. **GoogleFormsQuestionCard**
Wrapper for individual questions with hover actions.

```tsx
<GoogleFormsQuestionCard
  id="q1"
  isActive={activeQuestionId === 'q1'}
  onFocus={() => setActiveQuestionId('q1')}
  onDuplicate={() => duplicateQuestion()}
  onDelete={() => deleteQuestion()}
>
  <GoogleFormsInput label="Your Question" />
</GoogleFormsQuestionCard>
```

**Features:**
- Drag handle icon
- Focus border (purple)
- Duplicate button
- Delete button
- Smooth animations

### 5. **GoogleFormsFloatingToolbar**
Right-side floating toolbar with action buttons.

**Features:**
- Add question
- Add title
- Add image
- Add video
- Add section
- Import questions
- Add grid
- Expandable menu

### 6. **Form Input Components**

#### GoogleFormsInput
```tsx
<GoogleFormsInput
  label="Question"
  placeholder="Your answer"
  required
  error={errors.field}
  helpText="Help text here"
/>
```

#### GoogleFormsTextarea
```tsx
<GoogleFormsTextarea
  label="Long answer"
  placeholder="Your answer"
  required
/>
```

#### GoogleFormsSelect
```tsx
<GoogleFormsSelect
  label="Multiple choice"
  options={[
    { value: 'opt1', label: 'Option 1' },
    { value: 'opt2', label: 'Option 2' },
  ]}
/>
```

#### GoogleFormsButton
```tsx
<GoogleFormsButton variant="primary" size="lg">
  Submit
</GoogleFormsButton>
```

**Button Variants:**
- `primary` - Solid purple
- `secondary` - Light purple background
- `outline` - Purple outline
- `ghost` - Transparent

**Sizes:**
- `sm` - Small button
- `md` - Medium button
- `lg` - Large button

### 7. **GoogleFormsDashboard**
Forms gallery view showing recent forms and templates.

```tsx
<GoogleFormsDashboard
  forms={formsList}
  templates={templatesList}
  onCreateForm={() => createNewForm()}
  onOpenForm={(id) => openForm(id)}
/>
```

**Features:**
- Search forms
- Form cards with metadata
- Template gallery
- Create form button
- Responsive grid layout

## Integration Steps

### Step 1: Install Dependencies
Framer Motion is already installed. No additional packages needed.

### Step 2: Update Your Form Component

Replace your existing form with the new Google Forms layout:

```tsx
import {
  GoogleFormsLayout,
  GoogleFormsQuestionCard,
  GoogleFormsInput,
  GoogleFormsTextarea,
  GoogleFormsButton,
} from '@/components/forms/index-google-forms';

export function MyForm() {
  const [formData, setFormData] = useState({...});
  const [activeQuestionId, setActiveQuestionId] = useState(null);

  return (
    <GoogleFormsLayout
      formTitle="My Questionnaire"
      formDescription="Please complete this form"
      onPublish={handlePublish}
      isEditable={true}
    >
      <GoogleFormsQuestionCard
        id="q1"
        isActive={activeQuestionId === 'q1'}
        onFocus={() => setActiveQuestionId('q1')}
      >
        <GoogleFormsInput
          label="Question 1"
          value={formData.field1}
          onChange={(e) => setFormData({...formData, field1: e.target.value})}
        />
      </GoogleFormsQuestionCard>

      {/* More questions... */}

      <GoogleFormsButton variant="primary" size="lg">
        Submit
      </GoogleFormsButton>
    </GoogleFormsLayout>
  );
}
```

### Step 3: Styling

The components use inline styles based on the updated design system:

```tsx
// Colors
colors.primary = '#673AB7' (Purple)
colors.primaryHover = '#5E35B1'
colors.primaryLight = '#F3EFFF'
colors.primaryBorder = '#D1C4E9'

// Spacing (8px system)
spacing[1] = '4px'
spacing[2] = '8px'
spacing[3] = '12px'
spacing[4] = '16px'
// ... up to spacing[16]

// Border Radius
borderRadius.sm = '8px'
borderRadius.md = '12px'
borderRadius.lg = '14px'
borderRadius.xl = '16px'

// Shadows (soft, minimal)
shadows.sm = '0 1px 2px rgba(0, 0, 0, 0.05)'
shadows.md = '0 2px 4px rgba(0, 0, 0, 0.08)'
shadows.lg = '0 4px 6px rgba(0, 0, 0, 0.1)'
```

## Customization

### Change Primary Color

Update `src/lib/constants.ts`:

```tsx
colors.primary = '#YOUR_COLOR';
colors.primaryHover = '#YOUR_DARKER_COLOR';
colors.primaryLight = '#YOUR_LIGHTER_COLOR';
```

### Modify Spacing

Adjust the spacing scale in `src/lib/constants.ts`:

```tsx
export const spacing = {
  0: '0',
  1: '4px',  // Modify these values
  2: '8px',
  // ...
};
```

### Theme Support

Components automatically support light and dark modes through the `ThemeContext`. Toggle themes in your app:

```tsx
const { isDark, toggleTheme } = useTheme();
```

## Example: Complete Form Integration

See `GoogleFormsQuestionnaireExample.tsx` for a complete example implementation.

## Features Included

✅ **Modern Design**
- Minimal, clean interface
- Material Design 3 principles
- Soft shadows and rounded corners
- Professional SaaS aesthetic

✅ **Responsive**
- Mobile-first design
- Works on desktop, tablet, mobile
- Flexible grid layouts
- Touch-friendly controls

✅ **Animations**
- Smooth transitions
- Framer Motion integration
- Hover effects
- Focus states

✅ **Accessibility**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Error handling

✅ **Dark Mode**
- Full dark theme support
- Automatic color adjustments
- Theme context integration

✅ **Customizable**
- Component-based architecture
- Easy to extend
- Inline styles (no CSS conflicts)
- TypeScript support

## Questions Preserved

Your existing questions and form logic are fully preserved. These components are purely presentational and don't change your form structure or data handling.

## Next Steps

1. Import the new components into your form page
2. Wrap your questions with GoogleFormsQuestionCard
3. Replace input fields with GoogleFormsInput/Textarea/Select
4. Use GoogleFormsLayout as the main wrapper
5. Test responsive design on different devices
6. Customize colors and spacing as needed

## Support

All components support:
- Light and dark themes
- Custom error messages
- Loading states (on buttons)
- Disabled states
- Help text
- Custom styling overrides

Enjoy your new Google Forms-inspired UI! 🎉
