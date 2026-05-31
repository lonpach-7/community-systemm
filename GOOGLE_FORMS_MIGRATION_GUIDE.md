# Google Forms UI - Migration Guide

## Overview
This guide shows how to migrate your existing form to use the new Google Forms-inspired UI components.

## File Structure
The new components are located in:
```
src/components/forms/
├── GoogleFormsTopNav.tsx           # Top navigation bar
├── GoogleFormsHeader.tsx           # Form header with title/description
├── GoogleFormsQuestionCard.tsx     # Question wrapper card
├── GoogleFormsFloatingToolbar.tsx  # Right-side floating toolbar
├── GoogleFormsLayout.tsx           # Main layout wrapper
├── GoogleFormsInput.tsx            # Text input
├── GoogleFormsTextarea.tsx         # Multi-line text input
├── GoogleFormsSelect.tsx           # Dropdown select
├── GoogleFormsButton.tsx           # Button component
├── GoogleFormsDashboard.tsx        # Forms gallery view
├── GoogleFormsQuestionnaireExample.tsx  # Complete example
├── GoogleFormsComponentShowcase.tsx    # Component showcase
└── index-google-forms.ts           # Component exports
```

## Step-by-Step Migration

### Step 1: Import the New Components

**Before:**
```tsx
import { SectionACommunityInfo } from '@/components/forms/SectionACommunityInfo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
```

**After:**
```tsx
import {
  GoogleFormsLayout,
  GoogleFormsQuestionCard,
  GoogleFormsInput,
  GoogleFormsTextarea,
  GoogleFormsSelect,
  GoogleFormsButton,
} from '@/components/forms/index-google-forms';
```

### Step 2: Wrap Form in GoogleFormsLayout

**Before:**
```tsx
export function CommunityQuestionnaireForm() {
  return (
    <div className="form-container">
      {/* Form content */}
    </div>
  );
}
```

**After:**
```tsx
export function CommunityQuestionnaireForm() {
  return (
    <GoogleFormsLayout
      formTitle="Community Questionnaire"
      formDescription="Please provide information about your community"
      onPublish={handlePublish}
    >
      {/* Form content */}
    </GoogleFormsLayout>
  );
}
```

### Step 3: Update Form Sections

**Before (Section A):**
```tsx
<div className="form-section-card">
  <h2>Section A: Community Information</h2>
  <div className="grid">
    <Input
      label="Catchment Area"
      placeholder="Enter catchment area"
      value={data.catchmentArea}
      onChange={(e) => onChange('catchmentArea', e.target.value)}
      error={errors.catchmentArea}
    />
    {/* More inputs */}
  </div>
</div>
```

**After:**
```tsx
<GoogleFormsQuestionCard id="section-a" questionNumber={1}>
  <div style={{ marginBottom: '24px' }}>
    <h3 style={{ fontSize: '18px', fontWeight: '600' }}>
      Section A: Community Information
    </h3>
  </div>
  <GoogleFormsInput
    label="Catchment Area"
    placeholder="Enter catchment area"
    value={data.catchmentArea}
    onChange={(e) => onChange('catchmentArea', e.target.value)}
    error={errors.catchmentArea}
    required
  />
  {/* More inputs */}
</GoogleFormsQuestionCard>
```

### Step 4: Replace Input Components

**Before:**
```tsx
<Input
  label="Community Name"
  placeholder="Enter name"
  value={formData.communityName}
  onChange={handleChange}
  error={errors.communityName}
/>
```

**After:**
```tsx
<GoogleFormsInput
  label="Community Name"
  placeholder="Enter name"
  value={formData.communityName}
  onChange={handleChange}
  error={errors.communityName}
  required
/>
```

### Step 5: Update Textareas

**Before:**
```tsx
<Textarea
  label="Description"
  placeholder="Enter description"
  value={formData.description}
  onChange={handleChange}
  error={errors.description}
/>
```

**After:**
```tsx
<GoogleFormsTextarea
  label="Description"
  placeholder="Enter description"
  value={formData.description}
  onChange={handleChange}
  error={errors.description}
  required
/>
```

### Step 6: Update Select Dropdowns

**Before:**
```tsx
<Select
  label="Category"
  value={formData.category}
  onChange={handleChange}
>
  <option value="">Select...</option>
  <option value="cat1">Category 1</option>
</Select>
```

**After:**
```tsx
<GoogleFormsSelect
  label="Category"
  value={formData.category}
  onChange={handleChange}
  options={[
    { value: 'cat1', label: 'Category 1' },
    { value: 'cat2', label: 'Category 2' },
  ]}
  required
/>
```

### Step 7: Update Buttons

**Before:**
```tsx
<Button onClick={handleSubmit}>Submit</Button>
```

**After:**
```tsx
<GoogleFormsButton variant="primary" size="lg" onClick={handleSubmit}>
  Submit
</GoogleFormsButton>
```

### Step 8: Add Active Question Tracking (Optional but Recommended)

```tsx
const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

<GoogleFormsQuestionCard
  id="q1"
  isActive={activeQuestionId === 'q1'}
  onFocus={() => setActiveQuestionId('q1')}
  onBlur={() => setActiveQuestionId(null)}
>
  {/* Question content */}
</GoogleFormsQuestionCard>
```

## Complete Migration Example

### Before (Old Implementation)
```tsx
export function OldCommunityForm() {
  const [formData, setFormData] = useState({ ...initialData });
  const [errors, setErrors] = useState({});

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <h1>Community Questionnaire</h1>
        <p>Please provide details about your community</p>
      </div>

      <div className="form-section">
        <h2>Community Information</h2>
        <Input
          label="Community Name"
          value={formData.communityName}
          onChange={(e) => setFormData({...formData, communityName: e.target.value})}
          error={errors.communityName}
        />
        <Input
          label="Catchment Area"
          value={formData.catchmentArea}
          onChange={(e) => setFormData({...formData, catchmentArea: e.target.value})}
          error={errors.catchmentArea}
        />
      </div>

      <Button onClick={handleSubmit}>Submit</Button>
    </div>
  );
}
```

### After (New Implementation)
```tsx
export function NewCommunityForm() {
  const [formData, setFormData] = useState({ ...initialData });
  const [errors, setErrors] = useState({});
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  return (
    <GoogleFormsLayout
      formTitle="Community Questionnaire"
      formDescription="Please provide details about your community"
      onPublish={handleSubmit}
    >
      <GoogleFormsQuestionCard
        id="q1"
        questionNumber={1}
        isActive={activeQuestionId === 'q1'}
        onFocus={() => setActiveQuestionId('q1')}
        onBlur={() => setActiveQuestionId(null)}
      >
        <GoogleFormsInput
          label="Community Name"
          value={formData.communityName}
          onChange={(e) => setFormData({...formData, communityName: e.target.value})}
          error={errors.communityName}
          required
        />
      </GoogleFormsQuestionCard>

      <GoogleFormsQuestionCard
        id="q2"
        questionNumber={2}
        isActive={activeQuestionId === 'q2'}
        onFocus={() => setActiveQuestionId('q2')}
        onBlur={() => setActiveQuestionId(null)}
      >
        <GoogleFormsInput
          label="Catchment Area"
          value={formData.catchmentArea}
          onChange={(e) => setFormData({...formData, catchmentArea: e.target.value})}
          error={errors.catchmentArea}
          required
        />
      </GoogleFormsQuestionCard>

      <GoogleFormsButton variant="primary" size="lg" onClick={handleSubmit}>
        Submit
      </GoogleFormsButton>
    </GoogleFormsLayout>
  );
}
```

## Component Mapping Reference

| Old Component | New Component | Notes |
|---|---|---|
| `<Input />` | `<GoogleFormsInput />` | Similar props |
| `<Textarea />` | `<GoogleFormsTextarea />` | Similar props |
| `<Select />` | `<GoogleFormsSelect />` | Use options array |
| `<Button />` | `<GoogleFormsButton />` | Add variant prop |
| Form wrapper `<div>` | `<GoogleFormsLayout />` | New structure |
| Section wrapper `<div>` | `<GoogleFormsQuestionCard />` | Replaces div + heading |
| Form header | `<GoogleFormsHeader />` | Auto-included in Layout |
| Top nav | `<GoogleFormsTopNav />` | Auto-included in Layout |

## API Compatibility

### GoogleFormsInput Props
```tsx
interface GoogleFormsInputProps {
  label?: string;           // Label text
  error?: string;           // Error message (auto red)
  helpText?: string;        // Help text below input
  required?: boolean;       // Shows red *
  isRequired?: boolean;     // Alternative to 'required'
  // Plus all standard HTML input props
}
```

### GoogleFormsSelect Props
```tsx
interface GoogleFormsSelectProps {
  label?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  options?: Array<{         // Use this instead of <option>
    value: string;
    label: string;
  }>;
  // Plus all standard HTML select props
}
```

### GoogleFormsButton Props
```tsx
interface GoogleFormsButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  // Plus all standard HTML button props
}
```

## Troubleshooting

### Q: My custom styling stopped working
**A:** Components use inline styles. CSS classes won't affect them. Use component props instead.

### Q: How do I add custom styling?
**A:** Use the standard HTML attributes and CSS inline styles, or modify the component files.

### Q: Can I mix old and new components?
**A:** Not recommended. It will work but look inconsistent. Best to migrate all at once.

### Q: How do I customize colors?
**A:** Update `src/lib/constants.ts` - all components reference these values.

### Q: Will my existing form data structure change?
**A:** No! Only the UI changes. Your data structure remains the same.

### Q: How do I keep form state?
**A:** Exactly the same. Just wrap existing state management with new components.

## Performance Considerations

1. **Memoization**: For forms with 50+ questions, memoize question cards
```tsx
const MemoQuestionCard = React.memo(GoogleFormsQuestionCard);
```

2. **State Management**: Keep state updates in callbacks for efficiency
```tsx
const handleInputChange = useCallback((id, value) => {
  setFormData(prev => ({ ...prev, [id]: value }));
}, []);
```

3. **Virtualization**: For very long forms, consider react-window

## Next Steps

1. ✅ Read `GOOGLE_FORMS_IMPLEMENTATION.md` for detailed docs
2. ✅ Check `GOOGLE_FORMS_QUICK_REFERENCE.md` for code examples
3. ✅ View `GoogleFormsComponentShowcase.tsx` for live component preview
4. ✅ Use `GoogleFormsQuestionnaireExample.tsx` as a template
5. ✅ Migrate your form component by component
6. ✅ Test thoroughly on mobile, tablet, and desktop
7. ✅ Customize colors and branding as needed

## Support

For issues or questions:
1. Check the inline comments in component files
2. Review TypeScript types for prop definitions
3. Look at example implementations
4. Test individual components in the showcase

---

Your questions and form logic are fully preserved. Only the visual presentation changes! 🎉
