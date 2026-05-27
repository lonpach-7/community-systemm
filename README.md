# 📋 FormFlow - Modern Form Builder Platform

> **A production-ready form builder inspired by Google Forms with a modern SaaS aesthetic.**

Build forms. Collect data. Instantly.

---

## ✨ Key Features

✅ **Complete Design System** - 50+ design tokens, zero external UI libraries  
✅ **Production-Ready Components** - 15+ reusable, fully typed components  
✅ **Modern Architecture** - Next.js 14, React 18, TypeScript  
✅ **Beautiful Interactions** - Smooth animations, hover effects, focus states  
✅ **State Management** - ThemeContext & FormContext for dark mode and form building  
✅ **Fully Responsive** - Desktop, tablet, and mobile optimized  
✅ **Dark Mode Support** - System preference detection + toggle  

---

## 🚀 Quick Start

### Prerequisites
```bash
Node.js 18+ and npm/yarn
```

### Installation & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
http://localhost:3000
```

### Navigate To
- **Landing:** `/`
- **Login:** `/login`
- **Register:** `/register`
- **Dashboard:** `/dashboard`
- **Form Builder:** `/dashboard/builder`
- **Responses:** `/responses`

---

## 📁 Project Structure

```
src/
├── app/                    # Pages & routes
├── components/             # Reusable UI components
├── context/                # ThemeContext & FormContext
├── lib/                    # Design tokens & utilities
├── types/                  # TypeScript definitions
├── hooks/                  # Custom hooks (template)
└── services/               # API services (template)
```

See [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) for full structure.

---

## 🎨 Design System

### Colors
- **Primary:** `#5F2EEA` (Purple-Blue)
- **Light Theme:** Clean whites & grays
- **Dark Theme:** Deep blues
- **Status Colors:** Success, Error, Warning, Info

### Spacing (8px Grid)
```
1=4px, 2=8px, 3=12px, 4=16px, 6=24px, 8=32px, 12=48px, 16=64px
```

### Typography & Components
- System font stack
- 12px → 36px sizes
- 7 button variants
- Input with icons
- Card components
- Fully accessible

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for complete documentation.

---

## 🧩 UI Components

**Button**
```tsx
<Button variant="primary" size="lg" isFullWidth>
  Click me
</Button>
```

**Input**
```tsx
<Input label="Email" type="email" icon="✉️" />
```

**Card**
```tsx
<Card hoverable>
  <CardHeader>Header</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

**Theme**
```tsx
const { isDark, toggleTheme } = useTheme();
const themeColors = getThemeColors(isDark);
```

---

## 📋 Form Builder Features

**7 Field Types:**
- Short Answer
- Paragraph
- Multiple Choice
- Checkboxes
- Dropdown
- File Upload
- Rating

**3-Panel Layout:**
- **Left:** Field toolbox
- **Center:** Form canvas
- **Right:** Settings tabs

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Complete design system |
| [VISUAL_GUIDE.md](VISUAL_GUIDE.md) | UI/UX components |
| [QUICKSTART.md](QUICKSTART.md) | Getting started |
| [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) | Details |

---

## 🔄 Backend Integration

1. Create API endpoints
2. Update services in `src/services/`
3. Replace mock data with API calls
4. Implement authentication

---

## 🚀 Deployment

Ready for deployment on:
- Vercel
- Netlify
- Self-hosted servers

---

## 📦 Tech Stack

- **React 18** - UI library
- **Next.js 14** - Framework
- **TypeScript** - Type safety
- **CSS-in-JS** - Inline styles

---

## 🎯 Next Steps

1. Explore the UI
2. Customize colors & tokens
3. Connect to your backend
4. Deploy to production

---

## 📝 License

MIT License

---

**FormFlow: Build. Collect. Analyze. 📋**

Made with ❤️ for modern teams
