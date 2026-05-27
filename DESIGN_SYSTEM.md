# FormFlow - Modern Form Builder

A production-ready form builder platform inspired by Google Forms with a modern SaaS aesthetic. Build forms, collect responses, and analyze results with ease.

## 🎨 Design System

### Colors

**Primary Colors:**
- Primary: `#5F2EEA` (Purple-Blue)
- Primary Light: `#EDE7FF`
- Primary Dark: `#3B82F6`

**Light Theme:**
- Background: `#F8F9FA`
- Card: `#FFFFFF`
- Border: `#E5E7EB`
- Text Primary: `#111827`
- Text Secondary: `#6B7280`
- Text Tertiary: `#9CA3AF`

**Dark Theme:**
- Background: `#0B1220`
- Card: `#111827`
- Border: `#1F2937`
- Text Primary: `#E5E7EB`
- Text Secondary: `#D1D5DB`
- Text Tertiary: `#9CA3AF`

**Status Colors:**
- Success: `#10B981`
- Error: `#EF4444`
- Warning: `#F59E0B`
- Info: `#3B82F6`

### Spacing

Based on 8px grid system:
- 0 = 0px
- 1 = 4px
- 2 = 8px
- 3 = 12px
- 4 = 16px
- 5 = 20px
- 6 = 24px
- 8 = 32px
- 12 = 48px
- 16 = 64px

### Typography

- Font: System font stack (SF Pro, Segoe UI, Roboto)
- Sizes: 12px → 36px (xs → 4xl)
- Weights: 300 (light) → 700 (bold)
- Line Heights: 1.2 → 1.75

### Border Radius

- Small: 8px
- Medium: 12px
- Large: 16px
- Full: 9999px (circles)

### Shadows

- Small: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- Medium: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- Large: `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- Extra Large: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`
- Focus: Purple glow outline

### Transitions

- Fast: 150ms ease-in-out
- Base: 200ms ease-in-out
- Slow: 300ms ease-in-out

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout with providers
│   ├── globals.css               # Global styles
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── dashboard/
│   │   ├── page.tsx              # Dashboard home
│   │   ├── builder.tsx           # Form builder (3-panel layout)
│   │   ├── forms.tsx             # Forms list
│   │   └── [id]/                 # Dynamic form routes
│   ├── register/
│   │   └── page.tsx              # Registration page
│   ├── admin/                    # Admin section
│   └── responses/                # Responses viewer
│
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx            # Button component
│   │   ├── Input.tsx             # Input component
│   │   ├── Card.tsx              # Card container
│   │   └── index.tsx             # Badge, Checkbox, Tabs, Select
│   ├── auth/
│   │   └── LoginForm.tsx         # Login form & auth layout
│   ├── dashboard/
│   │   ├── FormGrid.tsx          # Forms grid layout
│   │   └── FormCard.tsx          # Individual form card
│   ├── forms/
│   │   ├── FieldPreview.tsx      # Field preview & toolbox
│   │   └── FormSettingsPanel.tsx # Settings sidebar
│   └── layout/
│       └── Sidebar.tsx           # Sidebar & top bar
│
├── context/
│   ├── ThemeContext.tsx          # Dark/light mode context
│   └── FormContext.tsx           # Form builder state
│
├── hooks/                        # Custom React hooks
│   └── (hooks go here)
│
├── lib/
│   ├── constants.ts              # Design tokens
│   ├── utils.ts                  # Utility functions
│   └── supabase.ts               # Supabase client (optional)
│
├── types/
│   └── index.ts                  # TypeScript type definitions
│
├── services/                     # API services
│   └── (services go here)
│
└── middleware.ts                 # Next.js middleware
```

## 🚀 Features

### ✅ Implemented

1. **Landing Page**
   - Hero section with CTA buttons
   - Feature highlights
   - Responsive design

2. **Authentication**
   - Split-screen login page
   - Email/password inputs
   - Remember me option
   - "Forgot password" link
   - Gradient left panel

3. **Dashboard**
   - Fixed sidebar with navigation
   - Top bar with search and create button
   - Form cards grid
   - Stats section
   - Dark mode toggle

4. **Form Builder (Core)**
   - 3-panel layout (Toolbox | Canvas | Settings)
   - Drag-handle for field reordering
   - 7 field types:
     - Short Answer
     - Paragraph
     - Multiple Choice
     - Checkboxes
     - Dropdown
     - File Upload
     - Rating
   - Inline editing (title, description)
   - Field duplication & deletion
   - Settings panel with tabs:
     - Question settings
     - Form settings
     - Theme customization
   - Auto-save indicator
   - Smooth transitions

5. **Design System**
   - Full color system
   - Spacing scale
   - Typography scale
   - Shadow system
   - Transitions/animations
   - Dark mode support

### 🎯 UI Components

- **Button** - Multiple variants (primary, secondary, ghost, danger)
- **Input** - With label, error, icon support
- **Card** - With header, body, footer sub-components
- **Checkbox** - With label
- **Badge** - Status indicators
- **Tabs** - Tabbed interface
- **Select** - Dropdown select

## 🛠 Configuration

### Next.js Setup

The project uses Next.js with:
- App Router
- TypeScript
- CSS-in-JS (inline styles)
- Server and Client Components

### Theme System

Themes are managed via React Context:

```tsx
const { isDark, toggleTheme } = useTheme();
const themeColors = getThemeColors(isDark);
```

### Form State Management

Form builder state uses context:

```tsx
const { currentForm, addField, updateField, deleteField } = useForm();
```

## 🎨 Dark Mode

Dark mode is automatically detected from system preferences and can be toggled via the theme button in the top bar. State is persisted in localStorage.

## 📱 Responsive Design

- Desktop-first approach
- Mobile-friendly breakpoints
- Touch-friendly interactions
- Flexible grid layouts

## 🔄 Development Workflow

1. Start development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Navigate to `/login` for authentication
4. Visit `/dashboard` for the main interface
5. Use `/dashboard/builder` for form building

## 📦 Dependencies

- React 18+
- Next.js 14+ (App Router)
- TypeScript
- No external UI libraries (design system built from scratch)

## 🔮 Future Enhancements

- [ ] Drag-and-drop field reordering (currently drag handle UI ready)
- [ ] Form responses viewer
- [ ] Analytics dashboard
- [ ] Form sharing & embed
- [ ] Conditional logic
- [ ] Payment integrations
- [ ] Email notifications
- [ ] API endpoints
- [ ] Database integration
- [ ] User authentication

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React, Next.js, and TypeScript**
