# Google Forms UI - Visual Architecture Guide

## 🏗️ Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│          GoogleFormsTopNav (Sticky Header)                  │
│  ┌─────────────────┐              ┌──────────────────────┐  │
│  │ 📋 Form Title   │              │ 👁️ Preview | ⚙️ Settings │  │
│  │ (Editable)      │              │        📤 Send      │  │
│  └─────────────────┘              └──────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│          GoogleFormsLayout (Main Container)                 │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  GoogleFormsHeader                                     │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ 🟣 Form Title (Large Input)                      │ │ │
│  │  │ Form Description (Textarea)                     │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  GoogleFormsQuestionCard (Question 1)                 │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ ⋮ ⋮  Drag Handle                              │ │ │
│  │  │     ┌────────────────────────────────┐        │ │ │
│  │  │     │ Question: Your Name          │        │ │ │
│  │  │     │ Input: [____________]        │ 📋 📄 │ │ │
│  │  │     └────────────────────────────────┘        │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                       │ │
│  │  ┌────────────────────────────────────────────────────┐ │ │
│  │  │  GoogleFormsQuestionCard (Question 2)             │ │ │
│  │  │  ┌──────────────────────────────────────────────┐ │ │
│  │  │  │ ⋮ ⋮  Drag Handle                          │ │ │
│  │  │  │     ┌────────────────────────────────────┐ │ │
│  │  │  │     │ Question: Email Address          │ │ │
│  │  │  │     │ Input: [_________________]       │ │ │
│  │  │  │     └────────────────────────────────────┘ │ │
│  │  │  └──────────────────────────────────────────────┘ │ │
│  │  │                                                   │ │
│  │  │  ... More Question Cards ...                     │ │
│  │                                                       │ │
│  │  ┌────────────────────────────────────────────────────┐ │ │
│  │  │  GoogleFormsButton (Submit)                       │ │ │
│  │  │  [          Send Form          ]                 │ │ │
│  │  └────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  GoogleFormsFloatingToolbar (Sticky Right)                  │
│  ┌──────────────────────────┐                              │
│  │                          │                              │
│  │  ┌──────────────────┐   │                              │
│  │  │ +               │   │ (Collapsed)                  │
│  │  │                  │   │                              │
│  │  └──────────────────┘   │                              │
│  │  Main Add Button         │                              │
│  └──────────────────────────┘                              │
└─────────────────────────────────────────────────────────────┘

                    OR (When Expanded)

┌─────────────────────────────────────────────────────────────┐
│  GoogleFormsFloatingToolbar (Expanded)                      │
│  ┌──────────────────────────┐                              │
│  │ ┌──────────────────┐    │                              │
│  │ │ 🎬               │    │                              │
│  │ └──────────────────┘    │ (Other options)             │
│  │ ┌──────────────────┐    │                              │
│  │ │ 🖼️               │    │                              │
│  │ └──────────────────┘    │                              │
│  │ ┌──────────────────┐    │                              │
│  │ │ 📋               │    │                              │
│  │ └──────────────────┘    │                              │
│  │ ┌──────────────────┐    │                              │
│  │ │ +               │    │                              │
│  │ └──────────────────┘    │                              │
│  │ Main Add Button         │                              │
│  └──────────────────────────┘                              │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Component Hierarchy

```
GoogleFormsLayout (Root)
│
├─ GoogleFormsTopNav
│  ├─ Form Title (Editable)
│  ├─ Preview Button
│  ├─ Settings Button
│  └─ Publish Button
│
├─ GoogleFormsHeader
│  ├─ Form Title Textarea
│  └─ Description Textarea
│
├─ Question Container (Your Content)
│  ├─ GoogleFormsQuestionCard 1
│  │  ├─ Drag Handle (GripVertical Icon)
│  │  ├─ GoogleFormsInput / Textarea / Select
│  │  ├─ Duplicate Button
│  │  └─ Delete Button
│  │
│  ├─ GoogleFormsQuestionCard 2
│  │  └─ ... (same structure)
│  │
│  └─ GoogleFormsQuestionCard N
│     └─ ... (same structure)
│
├─ GoogleFormsButton (Submit)
│
└─ GoogleFormsFloatingToolbar
   ├─ Main Add Button (Fixed)
   └─ Expandable Menu
      ├─ Add Question
      ├─ Add Title
      ├─ Add Image
      ├─ Add Video
      ├─ Add Section
      ├─ Import Questions
      └─ Add Grid
```

## 🎨 Visual Layout Breakdown

### Top Navigation Bar
```
┌────────────────────────────────────────────────────────────┐
│  📋 Community Questionnaire    [👁️ Preview] [⚙️] [📤 Send]  │
└────────────────────────────────────────────────────────────┘
```

### Form Header Section
```
┌────────────────────────────────────────────────────────────┐
│ 🔵 Community Questionnaire                                 │
│                                                             │
│    Please provide information about your community         │
│                                                             │
└────────────────────────────────────────────────────────────┘
```

### Question Card (Normal State)
```
┌────────────────────────────────────────────────────────────┐
│  ⋮  Community Name *                                        │
│  ⋮  ┌────────────────────────────────────────────────────┐ │
│     │ Enter community name...                            │ │
│     └────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
```

### Question Card (Active State)
```
┌──🔵──────────────────────────────────────────────────────🔵─┐
│  ⋮  Community Name *                              📋    ❌   │
│  ⋮  ┌────────────────────────────────────────────────────┐  │
│     │ Enter community name...                            │  │
│     └────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘

🔵 Purple border shows active state
📋 Duplicate button on hover
❌ Delete button on hover
```

### Floating Toolbar (Collapsed)
```
     ┌─────────┐
     │    +    │  56x56 Button
     │    +    │  Purple Background
     │    +    │  Fixed Position
     └─────────┘  Right + Bottom
```

### Floating Toolbar (Expanded)
```
     ┌────────┐
     │ 🎬     │  48x48 Button
     ├────────┤
     │ 🖼️      │  48x48 Button
     ├────────┤
     │ 📋     │  48x48 Button
     ├────────┤
     │ +      │  56x56 Main Button
     └────────┘
```

## 🔄 Data Flow

```
User Input
    ↓
GoogleFormsInput/Textarea/Select
    ↓
onChange Handler
    ↓
State Update (setFormData)
    ↓
Component Re-render
    ↓
Display New Value
```

## 🎨 Color Flow in Light Mode

```
Background: #F8F9FA
    ↓
Card (Question): #FFFFFF
    ↓
Text (Primary): #202124
Text (Secondary): #5F6368
    ↓
Border: #E0E0E0
    ↓
Focus State: 
  Border: #673AB7 (Purple)
  Shadow: rgba(103, 58, 183, 0.14)
    ↓
Hover State:
  Background: #F3EFFF (Light Purple)
```

## 🌙 Color Flow in Dark Mode

```
Background: #121212
    ↓
Card (Question): #1E1E1E
    ↓
Text (Primary): #E8EAED
Text (Secondary): #9AA0A6
    ↓
Border: #333333
    ↓
Focus State:
  Border: #673AB7 (Purple - Same)
  Shadow: rgba(103, 58, 183, 0.24)
    ↓
Hover State:
  Background: Dark variation
```

## 📱 Responsive Layout

### Desktop (1920px)
```
┌─────────────────────────────────┐
│    Sticky Top Nav               │
├─────────────────────────────────┤
│                                 │
│  ┌──────────────────────────┐  │
│  │  Form (Max 800px)        │  │
│  │  Centered with padding   │  │ ← Main content
│  │                          │  │
│  └──────────────────────────┘  │
│                                 │    ┌───────┐
│                                 │    │ +     │ ← Floating
│                                 │    └───────┘    Toolbar
└─────────────────────────────────┘
```

### Tablet (768px)
```
┌─────────────────────────────┐
│    Sticky Top Nav           │
├─────────────────────────────┤
│                             │
│  ┌────────────────────────┐ │
│  │  Form (Full width)     │ │
│  │  with padding          │ │ ← Main content
│  │                        │ │
│  └────────────────────────┘ │
│                             │  ┌─────┐
│                             │  │ +   │ ← Floating
│                             │  └─────┘    Toolbar
└─────────────────────────────┘
```

### Mobile (375px)
```
┌──────────────────┐
│  Sticky Top Nav  │
├──────────────────┤
│                  │
│ ┌──────────────┐ │
│ │  Form       │ │
│ │  (Full)     │ │ ← Single Column
│ │             │ │
│ │  Question   │ │
│ │  Card       │ │
│ │  [______]   │ │
│ │             │ │
│ │  Question   │ │
│ │  Card       │ │
│ │  [______]   │ │
│ │             │ │
│ │  [Submit]   │ │
│ └──────────────┘ │
│  ┌─────┐         │ ← Bottom
│  │ +   │         │    Toolbar
│  └─────┘         │
└──────────────────┘
```

## 🔀 State Transitions

### Question Card State Machine

```
                    ┌─────────────┐
                    │   Inactive  │
                    │  (No Border)│
                    └──────┬──────┘
                           │
                      onFocus()
                           │
                           ▼
                    ┌─────────────┐
                    │   Active    │
                    │ (🔵 Border) │
                    └──────┬──────┘
                           │
                      onBlur()
                           │
                           ▼
                    ┌─────────────┐
                    │   Inactive  │
                    └─────────────┘
```

### Floating Toolbar State Machine

```
              ┌──────────────┐
              │  Collapsed   │
              │  (One Button)│
              └────────┬─────┘
                       │
                   onClick()
                       │
                       ▼
              ┌──────────────┐
              │  Expanded    │
              │ (7 Buttons)  │
              └────────┬─────┘
                       │
                   onClick()
                       │
                       ▼
              ┌──────────────┐
              │  Collapsed   │
              └──────────────┘
```

## 📐 Spacing System (8px Grid)

```
spacing[1] = 4px    ← Micro spacing
spacing[2] = 8px    ← Extra small
spacing[3] = 12px   ← Small
spacing[4] = 16px   ← Base (Most common)
spacing[5] = 20px   ← Medium
spacing[6] = 24px   ← Large
spacing[7] = 28px   ← X-Large
spacing[8] = 32px   ← 2X-Large

Example Usage:
┌─ spacing[4]
│  ┌──────────────────────┐
│  │  Question Card      │ ← spacing[6] padding
│  │  ┌──────────────┐   │ ← spacing[4] gap
│  │  │ Input Field │   │
│  │  └──────────────┘   │
│  └──────────────────────┘
└─ spacing[6] bottom margin
```

## 🎭 Interactive States

### Input Field States

```
Normal:      ┌──────────────┐
             │              │
             │ Border: Gray │
             └──────────────┘

Focused:     ┌──────────────┐
             │              │  ← Border: Purple
             │              │     Shadow: Light Purple
             └──────────────┘

Error:       ┌──────────────┐
             │              │  ← Border: Red
             │              │     Error message below
             └──────────────┘

Disabled:    ┌──────────────┐
             │              │  ← Opacity: 0.5
             │ (disabled)   │     Cursor: not-allowed
             └──────────────┘
```

### Button States

```
Default:   [   Button   ]  ← Purple (#673AB7)

Hover:     [   Button   ]  ← Darker Purple (#5E35B1)
                           ← Shadow added

Pressed:   [   Button   ]  ← Scale 0.95

Disabled:  [   Button   ]  ← Opacity 0.6
                           ← Cursor not-allowed
```

## 🎬 Animation Lifecycle

```
Component Mount:
  ↓
Initial Animation (fade in, slide up)
  ↓
Interactive (hovering, focusing)
  ↓
State Changes (smooth transitions)
  ↓
Component Unmount (fade out)
```

## 🔐 Component Props Flow

```
GoogleFormsLayout
  ├─ formTitle → GoogleFormsTopNav & GoogleFormsHeader
  ├─ formDescription → GoogleFormsHeader
  ├─ onPublish → GoogleFormsTopNav
  ├─ isEditable → All child components
  └─ children (Questions)
     └─ GoogleFormsQuestionCard
        ├─ id
        ├─ isActive
        ├─ onFocus
        ├─ onBlur
        ├─ onDuplicate
        ├─ onDelete
        └─ children (Input/Textarea/Select)
           ├─ label
           ├─ value
           ├─ onChange
           ├─ error
           ├─ required
           └─ helpText
```

## 🎯 Visual Hierarchy

```
1. Form Title (Largest - #202124 - 30px)
   ↓
2. Form Description (#5F6368 - 16px)
   ↓
3. Question Labels (Medium - #202124 - 14px)
   ↓
4. Input Fields (Regular - 16px)
   ↓
5. Help Text (Small - #5F6368 - 14px)
   ↓
6. Error Messages (Smallest - #EA4335 - 12px)
```

## 🌐 Z-Index Stack

```
Z-Index: 1070  → Tooltips (if added)
Z-Index: 1060  → Popovers (if added)
Z-Index: 1050  → Modals (if added)
Z-Index: 1040  → Offcanvas (if added)
Z-Index: 1030  → Backdrop (if added)
Z-Index: 1020  → Floating Toolbar
Z-Index: 1010  → Top Nav (sticky)
Z-Index: 1000  → Dropdowns
Z-Index: 0     → Normal elements
Z-Index: -1    → Hidden elements
```

## 📊 Component Size Reference

```
Main Button:     56x56px (circle)
Secondary BTN:   48x48px (circle)
Regular Button:  36px height
Small Button:    28px height
Input Field:     40px height
Textarea:        100px min-height

Question Card:   100% width, 160+ px height
Form Max Width:  800px
Floating Icon:   18-24px
```

---

This visual guide helps understand how all components work together to create a cohesive, professional Google Forms-inspired interface! 🎨
