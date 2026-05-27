# FormFlow - Visual Design Guide

## 🎨 UI/UX Components Overview

### 1. BUTTON COMPONENT

**Variants:**
```
┌─────────────────────────────────────┐
│  PRIMARY          SECONDARY         │
│  ▐ Purple        ▐ Gray/Hover       │
│    Button          Button           │
│  (Hover: lift)   (Hover: subtle)    │
│                                     │
│  GHOST            DANGER            │
│  ▐ Text-only      ▐ Red             │
│    Link Button       Button         │
│  (Hover: bg)     (Hover: darker)    │
└─────────────────────────────────────┘
```

**Sizes:**
```
Small:    padding: 4px 12px
Medium:   padding: 12px 16px ← Default
Large:    padding: 16px 24px
```

---

### 2. INPUT COMPONENT

```
┌──────────────────────────────────┐
│ Email                            │
│ ┌──────────────────────────────┐ │
│ │ ✉️  you@example.com          │ │
│ └──────────────────────────────┘ │
│                                  │
│ Optional Help Text               │
└──────────────────────────────────┘
```

**Focus State:**
- Purple glow outline
- Border color: primary
- Box shadow: focus

**Error State:**
- Red border
- Error message in red text

---

### 3. CARD COMPONENT

```
┌─────────────────────────────────┐
│  Card Header                    │
├─────────────────────────────────┤
│  Card Body                      │
│  (Main content)                 │
├─────────────────────────────────┤
│  Card Footer                    │
│  (Action buttons)               │
└─────────────────────────────────┘
```

**Hover Effect (hoverable=true):**
- Lift: translateY(-4px)
- Shadow: lg (larger)
- Border: primary color

---

### 4. LAYOUT: LOGIN PAGE

```
┌─────────────────────────────────────────────────────────┐
│  ████████████████████    │                              │
│  ████████████████████    │    Welcome back              │
│  ████████████████████    │                              │
│  Gradient Branding    │    ┌──────────────────────────┐ │
│  (Left Panel)         │    │ Email                    │ │
│                       │    │ [✉️  email@example.com] │ │
│  "Build forms..."     │    │                          │ │
│  Tagline              │    │ Password                 │ │
│                       │    │ [🔒  ••••••••]          │ │
│  Logo & tagline       │    │                          │ │
│                       │    │ ☑ Remember me            │ │
│  © 2024               │    │                          │ │
│  FormFlow             │    │ [Sign In]                │ │
│                       │    │                          │ │
│                       │    │ ─ or ─                   │ │
│                       │    │ Create account           │ │
│                       │    └──────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

### 5. LAYOUT: DASHBOARD

```
┌──────────────────────────────────────────────────────────────┐
│  📋 FormFlow    🔍 Search forms...  ➕ Create  🌙  👤       │
├───────────────┬──────────────────────────────────────────────┤
│               │                                              │
│ 📊 Dashboard  │  Dashboard                                   │
│ 📝 My Forms   │                                              │
│ 🎨 Templates  │  📊 Total Responses: 204                     │
│ 📬 Responses  │  📝 Active Forms: 4                          │
│ 📈 Analytics  │  📈 Completion Rate: 87%                     │
│ ⚙️  Settings  │                                              │
│               │  ┌─────────┬──────────┬──────────┬────────┐ │
│               │  │ Form 1  │  Form 2  │  Form 3  │ Form 4 │ │
│               │  └─────────┴──────────┴──────────┴────────┘ │
│               │                                              │
└───────────────┴──────────────────────────────────────────────┘
```

---

### 6. LAYOUT: FORM BUILDER (3-PANEL)

```
┌──────────────┬─────────────────────────────────┬──────────────┐
│  Toolbox     │  Canvas                         │  Settings    │
├──────────────┼─────────────────────────────────┼──────────────┤
│              │                                 │              │
│ Add fields   │  Form Title (editable)          │ Question ⚙   │
│              │  Form Description (editable)    │              │
│ ✏️ Short     │                                 │ ✓ Saved      │
│ Answer       │  ┌──────────────────────────┐   │              │
│              │  │ What is your name?     ⋮│   │ Question     │
│ 📄 Para...   │  │ ┌────────────────────┐ ⋮│   │ Settings     │
│              │  │ │Short answer text   │ 📋  │              │
│ ⭕ Multiple   │  │ └────────────────────┘    │              │
│ Choice       │  │ ☑ Required               │   │ Form         │
│              │  │ Duplicate │ Delete          │ Settings     │
│ ☑ Checkboxes │  └──────────────────────────┘   │              │
│              │                                 │ Theme        │
│ 📋 Dropdown  │  ┌──────────────────────────┐   │ Settings     │
│              │  │ Tell us about you      ⋮│   │              │
│ 📎 File      │  │ ┌────────────────────┐ ⋮│   │              │
│              │  │ │Paragraph text area │ 📋  │              │
│ ⭐ Rating    │  │ └────────────────────┘    │              │
│              │  │ ☐ Required               │   │              │
│              │  │ Duplicate │ Delete          │              │
│              │  └──────────────────────────┘   │              │
│              │                                 │              │
│              │  [Save Form]  [Back]            │              │
└──────────────┴─────────────────────────────────┴──────────────┘
```

---

### 7. FORM CARD (Dashboard Grid)

```
┌────────────────────────────────┐
│  Customer Feedback Form     ⋮  │
│  Collect feedback...            │
│                                 │
│  ──────────────────────────────│
│  Responses: 45                  │
│  Last updated: 2 days ago       │
└────────────────────────────────┘
```

**3-Dot Menu Options:**
```
┌──────────────┐
│ ✏️ Edit       │
├──────────────┤
│ 📊 View      │
│   Responses  │
├──────────────┤
│ 🗑️ Delete    │
└──────────────┘
```

---

### 8. FIELD TYPES IN BUILDER

```
✏️ SHORT ANSWER
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ ✏️ Short Answer            │
│ ┌───────────────────────┐  │
│ │ User input here...    │  │
│ └───────────────────────┘  │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘

📄 PARAGRAPH
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ 📄 Paragraph                │
│ ┌───────────────────────┐  │
│ │ Multi-line text area  │  │
│ │ for longer answers    │  │
│ └───────────────────────┘  │
│ ☐ Required          📋 🗑️  │
└─────────────────────────────┘

⭕ MULTIPLE CHOICE
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ ⭕ Multiple Choice          │
│ ⭕ Option 1                 │
│ ⭕ Option 2                 │
│ ⭕ Option 3                 │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘

☑️ CHECKBOXES
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ ☑️ Checkboxes               │
│ ☐ Option 1                  │
│ ☐ Option 2                  │
│ ☐ Option 3                  │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘

📋 DROPDOWN
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ 📋 Dropdown                 │
│ ┌───────────────────────┐  │
│ │ Select an option   ▼ │  │
│ └───────────────────────┘  │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘

📎 FILE UPLOAD
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ 📎 File Upload              │
│ ┌───────────────────────┐  │
│ │  📁 Upload file       │  │
│ └───────────────────────┘  │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘

⭐ RATING
┌─────────────────────────────┐
│ Question Title        ⋮⋮    │
│ ⭐ Rating                   │
│ ⭐ ⭐ ⭐ ⭐ ⭐              │
│ ☑ Required          📋 🗑️  │
└─────────────────────────────┘
```

---

### 9. COLOR PALETTE

**Light Theme:**
```
┌─────────────────────────────────────────┐
│ Background: #F8F9FA  ▮                  │
│ Card: #FFFFFF       ▮                  │
│ Border: #E5E7EB     ▮                  │
│ Primary: #5F2EEA    ▮                  │
│ Success: #10B981    ▮                  │
│ Error: #EF4444      ▮                  │
│ Warning: #F59E0B    ▮                  │
└─────────────────────────────────────────┘
```

**Dark Theme:**
```
┌─────────────────────────────────────────┐
│ Background: #0B1220  ▮                  │
│ Card: #111827        ▮                  │
│ Border: #1F2937      ▮                  │
│ Primary: #5F2EEA     ▮                  │
│ Success: #10B981     ▮                  │
│ Error: #EF4444       ▮                  │
│ Warning: #F59E0B     ▮                  │
└─────────────────────────────────────────┘
```

---

### 10. SIDEBAR NAVIGATION

```
┌──────────────────────┐
│  📊 Dashboard        │ ← Active (bg: #EDE7FF)
│  📝 My Forms         │
│  🎨 Templates        │
│  📬 Responses        │
│  📈 Analytics        │
│  ⚙️  Settings        │
└──────────────────────┘

Active item:
- Background: #EDE7FF (primaryLight)
- Text: #5F2EEA (primary)
- Font weight: 600
```

---

### 11. TOP BAR

```
┌──────────────────────────────────────────────────────┐
│  📋 FormFlow    🔍 [Search forms...]  ➕   🌙  👤  │
└──────────────────────────────────────────────────────┘

Logo        Search bar       Theme    User
(left)      (center)         Toggle   Avatar
                             (right)
```

---

### 12. RESPONSIVE BREAKDOWN

**Desktop (≥1024px)**
- Full 3-panel layout for builder
- Sidebar width: 260px
- Top bar height: 64px

**Tablet (768px - 1023px)**
- Adjusted spacing
- Sidebar collapsible

**Mobile (<768px)**
- Stacked layout
- Hamburger menu
- Touch-friendly buttons

---

### 13. INTERACTION STATES

**Button Hover:**
```
Normal      →    Hover
[Button]         [Button] ↑ (translateY: -2px)
                 Shadow: lg
```

**Card Hover:**
```
Normal      →    Hover
┌─────────┐      ┌─────────┐ ↑
│ Card    │  →   │ Card    │ (hover effect)
│         │      │         │ Shadow: lg
└─────────┘      └─────────┘ Border: primary
```

**Input Focus:**
```
Normal              →    Focus
┌─────────────┐         ┌─────────────┐
│ Input       │    →    │ Input       │
└─────────────┘         └─────────────┘
                        🔵 Purple glow
```

---

### 14. SPACING SYSTEM (8px Grid)

```
1 = 4px   ▐       8 = 32px  ▐▐▐▐
2 = 8px   ▐▐      12 = 48px ▐▐▐▐▐▐
3 = 12px  ▐▐▐     16 = 64px ▐▐▐▐▐▐▐▐
4 = 16px  ▐▐▐▐
6 = 24px  ▐▐▐▐▐▐
```

---

### 15. BORDER RADIUS

```
Small:   8px   ┌───┐
Medium: 12px   ╭───╮
Large:  16px   ╭─────╮
Full:   50%    ◯ ◯ ◯
```

---

## 🎯 Design Tokens Summary

| Category | Token | Value |
|----------|-------|-------|
| Color | Primary | #5F2EEA |
| Color | Error | #EF4444 |
| Spacing | Base | 8px |
| Typography | Base Size | 16px |
| Shadow | Medium | 0 4px 6px rgba(0,0,0,0.1) |
| Radius | Medium | 12px |
| Duration | Base | 200ms |

---

**This design system ensures consistency across all pages and components!** 🎨
