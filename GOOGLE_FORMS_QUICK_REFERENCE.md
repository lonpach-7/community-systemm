# Google Forms UI - Quick Reference Guide

## Common Usage Patterns

### 1. Simple Form with Text Input

```tsx
import { GoogleFormsLayout, GoogleFormsQuestionCard, GoogleFormsInput, GoogleFormsButton } from '@/components/forms/index-google-forms';

export function SimpleForm() {
  const [name, setName] = useState('');

  return (
    <GoogleFormsLayout formTitle="Contact Form">
      <GoogleFormsQuestionCard id="q1">
        <GoogleFormsInput
          label="Your Name"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </GoogleFormsQuestionCard>
      <GoogleFormsButton variant="primary">Submit</GoogleFormsButton>
    </GoogleFormsLayout>
  );
}
```

### 2. Form with Multiple Question Types

```tsx
<GoogleFormsLayout formTitle="Feedback Survey">
  {/* Short Text */}
  <GoogleFormsQuestionCard id="q1">
    <GoogleFormsInput label="What is your name?" />
  </GoogleFormsQuestionCard>

  {/* Long Text */}
  <GoogleFormsQuestionCard id="q2">
    <GoogleFormsTextarea label="Tell us your feedback" />
  </GoogleFormsQuestionCard>

  {/* Dropdown */}
  <GoogleFormsQuestionCard id="q3">
    <GoogleFormsSelect
      label="How satisfied are you?"
      options={[
        { value: 'very', label: 'Very Satisfied' },
        { value: 'okay', label: 'Okay' },
        { value: 'unsatisfied', label: 'Unsatisfied' },
      ]}
    />
  </GoogleFormsQuestionCard>
</GoogleFormsLayout>
```

### 3. Form with Validation

```tsx
export function ValidatedForm() {
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message) newErrors.message = 'Message is required';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <GoogleFormsLayout formTitle="Contact Us">
        <GoogleFormsQuestionCard id="q1">
          <GoogleFormsInput
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />
        </GoogleFormsQuestionCard>

        <GoogleFormsQuestionCard id="q2">
          <GoogleFormsTextarea
            label="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            error={errors.message}
            required
          />
        </GoogleFormsQuestionCard>

        <GoogleFormsButton type="submit" variant="primary">
          Send Message
        </GoogleFormsButton>
      </GoogleFormsLayout>
    </form>
  );
}
```

### 4. Interactive Form with Question Cards

```tsx
export function InteractiveForm() {
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, string>>({});

  const questions = [
    { id: 'q1', label: 'Your Name' },
    { id: 'q2', label: 'Your Email' },
    { id: 'q3', label: 'Your Message' },
  ];

  return (
    <GoogleFormsLayout formTitle="Survey">
      {questions.map((q) => (
        <GoogleFormsQuestionCard
          key={q.id}
          id={q.id}
          isActive={activeQuestionId === q.id}
          onFocus={() => setActiveQuestionId(q.id)}
          onBlur={() => setActiveQuestionId(null)}
          onDuplicate={() => console.log('Duplicate question', q.id)}
          onDelete={() => console.log('Delete question', q.id)}
        >
          <GoogleFormsInput
            label={q.label}
            value={responses[q.id] || ''}
            onChange={(e) =>
              setResponses({ ...responses, [q.id]: e.target.value })
            }
          />
        </GoogleFormsQuestionCard>
      ))}
      <GoogleFormsButton variant="primary">Submit</GoogleFormsButton>
    </GoogleFormsLayout>
  );
}
```

### 5. Dashboard/Forms Gallery

```tsx
export function FormsDashboard() {
  const [forms, setForms] = useState([
    {
      id: '1',
      title: 'Customer Feedback',
      description: 'Help us improve',
      lastEdited: 'Today at 3:30 PM',
      responseCount: 42,
    },
    {
      id: '2',
      title: 'Event Registration',
      description: 'Register for the event',
      lastEdited: 'Yesterday',
      responseCount: 125,
    },
  ]);

  return (
    <GoogleFormsDashboard
      forms={forms}
      onCreateForm={() => console.log('Create new form')}
      onOpenForm={(id) => console.log('Open form', id)}
      onDeleteForm={(id) => setForms(forms.filter((f) => f.id !== id))}
    />
  );
}
```

### 6. Form with Complex Layout

```tsx
<GoogleFormsLayout
  formTitle="Application Form"
  formDescription="Apply to our program"
  onPublish={() => handlePublish()}
  onPreview={() => handlePreview()}
>
  {/* Section 1: Personal Information */}
  <GoogleFormsQuestionCard id="personal">
    <h3>Personal Information</h3>
    <GoogleFormsInput label="First Name" />
    <GoogleFormsInput label="Last Name" />
    <GoogleFormsInput label="Email" type="email" />
  </GoogleFormsQuestionCard>

  {/* Section 2: Details */}
  <GoogleFormsQuestionCard id="details">
    <h3>Details</h3>
    <GoogleFormsTextarea label="Tell us about yourself" />
    <GoogleFormsSelect
      label="Experience Level"
      options={[
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'expert', label: 'Expert' },
      ]}
    />
  </GoogleFormsQuestionCard>

  {/* Submit */}
  <GoogleFormsButton variant="primary" size="lg">
    Apply Now
  </GoogleFormsButton>
</GoogleFormsLayout>
```

## Button Usage

### Button Variants

```tsx
{/* Primary - Main action */}
<GoogleFormsButton variant="primary">Submit</GoogleFormsButton>

{/* Secondary - Alternative action */}
<GoogleFormsButton variant="secondary">Save Draft</GoogleFormsButton>

{/* Outline - Less prominent */}
<GoogleFormsButton variant="outline">Cancel</GoogleFormsButton>

{/* Ghost - Minimal style */}
<GoogleFormsButton variant="ghost">Learn More</GoogleFormsButton>
```

### Button Sizes

```tsx
<GoogleFormsButton size="sm">Small</GoogleFormsButton>
<GoogleFormsButton size="md">Medium</GoogleFormsButton>
<GoogleFormsButton size="lg">Large</GoogleFormsButton>
```

### With Icons (Lucide React)

```tsx
import { Send, Save, X } from 'lucide-react';

<GoogleFormsButton variant="primary" icon={<Send size={16} />}>
  Send
</GoogleFormsButton>

<GoogleFormsButton variant="secondary" icon={<Save size={16} />}>
  Save
</GoogleFormsButton>

<GoogleFormsButton variant="ghost" icon={<X size={16} />}>
  Close
</GoogleFormsButton>
```

## Input with Error Handling

```tsx
<GoogleFormsInput
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
  helpText="We'll never share your email"
  required
/>
```

## Textarea with Validation

```tsx
<GoogleFormsTextarea
  label="Message"
  placeholder="Type your message here..."
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  error={messageError}
  helpText="Minimum 10 characters"
  required
/>
```

## Select with Options

```tsx
<GoogleFormsSelect
  label="Choose Category"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  options={[
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Support' },
    { value: 'feedback', label: 'Feedback' },
    { value: 'sales', label: 'Sales' },
  ]}
  required
/>
```

## Styling Tips

### Custom Colors

Update `src/lib/constants.ts`:

```tsx
colors.primary = '#673AB7';        // Main color
colors.primaryHover = '#5E35B1';   // Hover state
colors.primaryLight = '#F3EFFF';   // Light background
colors.primaryBorder = '#D1C4E9';  // Subtle border
```

### Spacing

Use the spacing scale consistently:

```tsx
spacing[1] = '4px'   // Micro
spacing[2] = '8px'   // Extra small
spacing[3] = '12px'  // Small
spacing[4] = '16px'  // Base
spacing[6] = '24px'  // Large
spacing[8] = '32px'  // X-Large
```

### Dark Mode

Components automatically respond to the theme:

```tsx
import { useTheme } from '@/context/ThemeContext';

const { isDark, toggleTheme } = useTheme();

// Components will automatically use dark colors when isDark is true
```

## Common Patterns

### Loading State
```tsx
<GoogleFormsButton loading={isSubmitting}>
  {isSubmitting ? 'Submitting...' : 'Submit'}
</GoogleFormsButton>
```

### Disabled State
```tsx
<GoogleFormsInput disabled placeholder="Readonly field" />
<GoogleFormsButton disabled>Unavailable</GoogleFormsButton>
```

### Required Field Indicator
```tsx
<GoogleFormsInput label="Name" required />
{/* Automatically shows red * */}
```

### Help Text
```tsx
<GoogleFormsInput
  label="Password"
  helpText="Min 8 characters, must include number"
/>
```

## Performance Tips

1. Use React.memo for complex question components
2. Implement virtualization for very long forms
3. Debounce onChange handlers
4. Use useCallback for event handlers
5. Memoize computed values

## Troubleshooting

### Components not showing purple color?
Check that `src/lib/constants.ts` has been updated with the new color values.

### Dark mode not working?
Ensure ThemeContext is provided at the root of your app.

### Animations not smooth?
Verify Framer Motion is installed: `npm list framer-motion`

### Styling conflicts?
Components use inline styles to avoid CSS conflicts.

## TypeScript Support

All components are fully typed:

```tsx
import {
  GoogleFormsLayout,
  GoogleFormsInput,
  GoogleFormsButton,
} from '@/components/forms/index-google-forms';

// Full type checking and autocomplete
```

---

For more details, see `GOOGLE_FORMS_IMPLEMENTATION.md`
