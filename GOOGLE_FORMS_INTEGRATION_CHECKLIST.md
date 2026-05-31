# Google Forms UI - Integration Checklist

## Pre-Integration Checklist

- [ ] Review `GOOGLE_FORMS_SUMMARY.md` for overview
- [ ] Read `GOOGLE_FORMS_IMPLEMENTATION.md` for detailed docs
- [ ] Check `GOOGLE_FORMS_QUICK_REFERENCE.md` for code examples
- [ ] Backup your current form components
- [ ] Note down your current color scheme (if you have custom branding)
- [ ] Verify Framer Motion is installed: `npm list framer-motion`

## Component Integration Checklist

### Step 1: Update Design System
- [ ] Open `src/lib/constants.ts`
- [ ] Verify colors have been updated to Google Forms palette
- [ ] Check spacing system (8px based)
- [ ] Confirm border radius values (12-16px)
- [ ] Review shadow definitions

### Step 2: Import Components
- [ ] Add imports to your form file:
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

### Step 3: Wrap Main Form
- [ ] Replace outer form `<div>` with `<GoogleFormsLayout>`
- [ ] Add `formTitle` prop
- [ ] Add `formDescription` prop (optional)
- [ ] Set `isEditable` prop (true for editing, false for preview)
- [ ] Add form callbacks (`onPublish`, `onPreview`, etc.)

### Step 4: Update Form Sections
For each section/group of questions:
- [ ] Replace section wrapper `<div>` with `<GoogleFormsQuestionCard>`
- [ ] Add unique `id` prop to each card
- [ ] Add `questionNumber` prop (optional)
- [ ] Implement `isActive`, `onFocus`, `onBlur` for tracking
- [ ] Add `onDuplicate` callback (optional)
- [ ] Add `onDelete` callback (optional)

### Step 5: Replace Input Fields
For each text input:
- [ ] Replace `<Input />` with `<GoogleFormsInput />`
- [ ] Keep `label` prop
- [ ] Keep `placeholder` prop
- [ ] Keep `value` and `onChange`
- [ ] Add `error` prop for validation errors
- [ ] Add `helpText` if needed
- [ ] Add `required` or `isRequired` for required fields

### Step 6: Replace Textareas
For each textarea:
- [ ] Replace `<Textarea />` with `<GoogleFormsTextarea />`
- [ ] Apply same steps as inputs above

### Step 7: Replace Select/Dropdowns
For each select:
- [ ] Replace `<Select />` with `<GoogleFormsSelect />`
- [ ] Convert `<option>` tags to `options` array:
  ```tsx
  options={[
    { value: 'val1', label: 'Label 1' },
    { value: 'val2', label: 'Label 2' },
  ]}
  ```
- [ ] Keep label, value, onChange, error

### Step 8: Replace Buttons
- [ ] Replace `<Button />` with `<GoogleFormsButton />`
- [ ] Add `variant` prop (primary, secondary, outline, ghost)
- [ ] Add `size` prop (sm, md, lg)
- [ ] Keep onClick handler
- [ ] Keep children text

### Step 9: Add State Management
- [ ] Add active question tracking:
  ```tsx
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  ```
- [ ] Connect to question cards:
  ```tsx
  isActive={activeQuestionId === 'q1'}
  onFocus={() => setActiveQuestionId('q1')}
  onBlur={() => setActiveQuestionId(null)}
  ```

### Step 10: Test Functionality
- [ ] Form renders without errors
- [ ] All questions are visible
- [ ] Input fields respond to typing
- [ ] Dropdown options work
- [ ] Error messages display
- [ ] Submit button works
- [ ] Validation triggers correctly

## Browser Testing Checklist

### Desktop (1920x1080)
- [ ] Layout looks good
- [ ] Text is readable
- [ ] Buttons are clickable
- [ ] Hover effects work
- [ ] Focus states are visible

### Tablet (768x1024)
- [ ] Layout is responsive
- [ ] Text hasn't shrunk too small
- [ ] Touch targets are adequate (min 44px)
- [ ] Floating toolbar is positioned well
- [ ] Top nav is still sticky

### Mobile (375x667)
- [ ] Single column layout
- [ ] Floating toolbar is accessible
- [ ] All buttons are tappable
- [ ] Text is readable
- [ ] No horizontal scrolling
- [ ] Form inputs are large enough

## Responsive Design Checklist

- [ ] Test on Chrome DevTools mobile view
- [ ] Test on actual mobile devices (iOS and Android)
- [ ] Test landscape orientation
- [ ] Test with different font sizes
- [ ] Verify touch interactions work
- [ ] Check keyboard navigation

## Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari
- [ ] Chrome Mobile

## Feature Testing Checklist

### Form Interactions
- [ ] Text input focus/blur works
- [ ] Validation errors display
- [ ] Help text shows correctly
- [ ] Required field indicator (*) displays
- [ ] Tab navigation works
- [ ] Enter key submits form

### Question Cards
- [ ] Cards highlight when active
- [ ] Hover actions appear on hover
- [ ] Duplicate button works (if implemented)
- [ ] Delete button works (if implemented)
- [ ] Drag handle is visible (if implemented)

### Floating Toolbar
- [ ] Toolbar button is visible
- [ ] Toolbar expands on click
- [ ] Toolbar collapses on click
- [ ] All action buttons work
- [ ] Toolbar doesn't overlap content

### Top Navigation
- [ ] Title is editable (if applicable)
- [ ] Preview button works
- [ ] Settings button works
- [ ] Publish button works
- [ ] Nav stays sticky on scroll

## Dark Mode Checklist

- [ ] Light mode displays correctly
- [ ] Dark mode displays correctly
- [ ] Theme toggle works
- [ ] Colors are readable in both modes
- [ ] Shadows are visible in both modes
- [ ] Text has sufficient contrast

## Accessibility Checklist

- [ ] All labels are associated with inputs
- [ ] Error messages are readable
- [ ] Required fields are marked
- [ ] Focus indicators are visible
- [ ] Keyboard navigation works (Tab, Shift+Tab)
- [ ] All buttons have labels
- [ ] Color not the only indicator
- [ ] Form is screen reader friendly

## Performance Checklist

- [ ] Page loads quickly (< 3 seconds)
- [ ] Animations are smooth (60fps)
- [ ] No console errors
- [ ] No memory leaks
- [ ] Form submits quickly
- [ ] No lag when typing

## Customization Checklist

- [ ] Colors match your branding (if customized)
- [ ] Spacing feels right
- [ ] Border radius looks good
- [ ] Shadows provide good depth
- [ ] Typography is consistent

## Data Integrity Checklist

- [ ] Form data structure unchanged
- [ ] Validation logic works same as before
- [ ] Error messages display correctly
- [ ] Form state updates properly
- [ ] Submit handler receives correct data
- [ ] No data is lost during submission

## Documentation Checklist

- [ ] Team understands new components
- [ ] Code comments are clear
- [ ] Props are documented
- [ ] Examples are provided
- [ ] Migration guide was followed
- [ ] Troubleshooting guide is available

## Deployment Checklist

- [ ] All tests pass locally
- [ ] No console errors in production build
- [ ] Form works on staging environment
- [ ] Mobile version tested
- [ ] Performance is acceptable
- [ ] Backup of old version created
- [ ] Ready for production deployment

## Post-Integration Checklist

- [ ] Monitor for any errors
- [ ] Get user feedback
- [ ] Check analytics (if applicable)
- [ ] Document any issues
- [ ] Plan for future enhancements
- [ ] Update team documentation

## Rollback Plan (If Needed)

- [ ] Old component files backed up at: `_backup/`
- [ ] Git commit made before changes: `git log --oneline`
- [ ] Rollback command: `git revert [commit-hash]`
- [ ] Previous version available on branch: `_old-ui`

## Quick Reference Shortcuts

### Import all components
```tsx
import {
  GoogleFormsLayout,
  GoogleFormsTopNav,
  GoogleFormsHeader,
  GoogleFormsQuestionCard,
  GoogleFormsFloatingToolbar,
  GoogleFormsInput,
  GoogleFormsTextarea,
  GoogleFormsSelect,
  GoogleFormsButton,
  GoogleFormsDashboard,
} from '@/components/forms/index-google-forms';
```

### Basic form template
```tsx
<GoogleFormsLayout formTitle="My Form">
  <GoogleFormsQuestionCard id="q1">
    <GoogleFormsInput label="Question 1" />
  </GoogleFormsQuestionCard>
  <GoogleFormsButton variant="primary">Submit</GoogleFormsButton>
</GoogleFormsLayout>
```

### With validation
```tsx
<GoogleFormsInput
  label="Email"
  type="email"
  error={errors.email}
  required
/>
```

## Common Issues & Solutions

### Issue: Colors not updating
**Solution**: Restart dev server after updating `constants.ts`

### Issue: Dark mode not working
**Solution**: Ensure `ThemeContext` provider is at app root

### Issue: Components not animating
**Solution**: Verify Framer Motion is installed

### Issue: Styling looks broken
**Solution**: Check that you're using new component names (GoogleForms*)

### Issue: Form data not submitting
**Solution**: Verify you wrapped form in `<form>` tag with `onSubmit`

## Getting Help

1. Check `GOOGLE_FORMS_QUICK_REFERENCE.md` for code examples
2. Review `GoogleFormsQuestionnaireExample.tsx` for working implementation
3. Check component source files for prop documentation
4. Search component files for inline comments
5. Review TypeScript types for interface definitions

## Success Criteria

✅ Form renders without errors
✅ All features work as expected
✅ Mobile responsive design looks good
✅ Dark mode works correctly
✅ Form data submits correctly
✅ No console errors
✅ Animations are smooth
✅ Accessibility standards met

---

**Estimated Time**: 1-2 hours for full integration
**Difficulty Level**: Easy to Medium
**Risk Level**: Low (no data changes, reversible)

Once you've completed all items on this checklist, your new Google Forms-inspired UI is ready to go! 🎉
