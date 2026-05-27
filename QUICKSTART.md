# FormFlow - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Exploring the App

### 1️⃣ Landing Page
- URL: `/`
- Features overview and call-to-action buttons
- Click "Get Started Free" or "Sign In" to proceed

### 2️⃣ Login Page
- URL: `/login`
- Email: any value (demo)
- Password: any value (demo)
- Features split-screen gradient design
- "Create account" link at bottom
- "Forgot password?" recovery link

### 3️⃣ Dashboard
- URL: `/dashboard`
- Sidebar navigation with 6 main sections:
  - 📊 Dashboard (home)
  - 📝 My Forms
  - 🎨 Templates
  - 📬 Responses
  - 📈 Analytics
  - ⚙️ Settings
- Top bar with search and form creation
- Dark mode toggle in top right

### 4️⃣ Form Builder
- URL: `/dashboard/builder`
- **Left Panel (Toolbox):** 7 field types to add
- **Center Panel (Canvas):** 
  - Click title/description to edit
  - Add fields from left panel
  - Click field to edit details
  - Drag handle (⋮⋮) to reorder
  - Duplicate (📋) and delete (🗑️) buttons
- **Right Panel (Settings):**
  - Question Settings
  - Form Settings
  - Theme Customization
  - Auto-save indicator

## 🎨 Design System Features

### Color Modes
- Light mode: Clean white background with soft shadows
- Dark mode: Deep blue background (#0B1220)
- Toggle in top bar (☀️/🌙)
- Preference saved to localStorage

### Interactive Elements
- **Buttons:** Hover lift effect (translateY -2px)
- **Cards:** Hover elevation with border highlight
- **Inputs:** Purple glow focus state
- **Links:** Smooth color transitions
- **Checkboxes:** Accent color in primary purple

### Spacing
All margins/padding use 8px grid system for consistency

### Animations
- Fast: 150ms (UI elements)
- Base: 200ms (interactions)
- Slow: 300ms (complex animations)

## 🧩 Component Examples

### Using the Button Component
```tsx
import { Button } from '@/components/ui/Button';

<Button variant="primary" size="md" isFullWidth>
  Click me
</Button>
```

### Using the Input Component
```tsx
import { Input } from '@/components/ui/Input';

<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  icon="✉️"
  error={error}
/>
```

### Using Theme
```tsx
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';

const { isDark, toggleTheme } = useTheme();
const themeColors = getThemeColors(isDark);

return (
  <div style={{ color: themeColors.text.primary }}>
    Content
  </div>
);
```

## 📋 Form Fields

### Available Field Types

1. **Short Answer** - Single line text input
2. **Paragraph** - Multi-line textarea
3. **Multiple Choice** - Radio buttons
4. **Checkboxes** - Multiple selection
5. **Dropdown** - Select from options
6. **File Upload** - Attachment support
7. **Rating** - Star rating (1-5)

### Field Properties

All fields support:
- Title (editable)
- Description
- Required toggle
- Placeholder text (where applicable)
- Options (for choice fields)
- Validation rules

## 🔧 Customization

### Changing Colors

Edit [lib/constants.ts](src/lib/constants.ts):

```tsx
export const colors = {
  primary: '#5F2EEA', // Change primary color
  light: {
    background: '#F8F9FA', // Light theme bg
  },
  dark: {
    background: '#0B1220', // Dark theme bg
  },
};
```

### Modifying Spacing

All spacing uses constants in [lib/constants.ts](src/lib/constants.ts):

```tsx
export const spacing = {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  // ...
};
```

### Adjusting Shadows

Shadows are defined as:

```tsx
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  // ...
};
```

## 🔌 API Integration

To connect to a backend:

1. Create services in [src/services](src/services/)
2. Update context providers in [src/context](src/context/)
3. Replace mock data with API calls

Example:

```tsx
// src/services/formService.ts
export async function createForm(form: Form) {
  const response = await fetch('/api/forms', {
    method: 'POST',
    body: JSON.stringify(form),
  });
  return response.json();
}
```

## 📁 File Structure Quick Reference

| Path | Purpose |
|------|---------|
| `src/app` | Pages & layouts |
| `src/components` | Reusable UI components |
| `src/context` | State management (Theme, Form) |
| `src/lib` | Utilities & design tokens |
| `src/types` | TypeScript definitions |
| `src/services` | API calls (optional) |
| `src/hooks` | Custom React hooks |

## 🐛 Troubleshooting

### Dark mode not persisting?
- Check browser localStorage is enabled
- Clear localStorage and toggle theme again

### Components not styling correctly?
- Ensure ThemeProvider wraps your component tree
- Check getThemeColors() is called correctly

### Form state not updating?
- Verify FormProvider wraps dashboard/builder pages
- Check FormContext usage with useForm()

## 📚 Learn More

- [Design System Documentation](DESIGN_SYSTEM.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Pro Tips

1. **Keyboard Navigation:** All interactive elements support keyboard navigation
2. **Accessibility:** Using semantic HTML and proper ARIA labels
3. **Performance:** Uses inline styles for zero CSS runtime overhead
4. **Dark Mode:** Automatically respects system preference
5. **Mobile:** Responsive grid layouts adapt to screen size

## 🎯 Next Steps

1. ✅ Explore the UI - Get familiar with the design
2. 🎨 Customize colors - Brand it for your needs
3. 🔗 Connect backend - Replace mock data with API
4. 📦 Build features - Add response analytics, sharing, etc.
5. 🚀 Deploy - Ready for production!

---

**Happy building! 🚀**
