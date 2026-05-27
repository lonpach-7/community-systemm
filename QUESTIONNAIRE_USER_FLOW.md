# Community Questionnaire - User Flow & Visual Guide

## 🎯 Complete User Journey

### Step 1: Form Loads
**URL:** `/dashboard/community-questionnaire`

**Initial State:**
- Page header: "Community Activity & Meeting Questionnaire"
- Subtitle: "Complete this form to report activities, plan events, or submit meeting documentation."
- Section A always visible
- Submit and Clear buttons at bottom

```
┌─ Community Activity & Meeting Questionnaire ─────────────────┐
│ Complete this form to report activities, plan events, or      │
│ submit meeting documentation.                                  │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│ Section A: Community Information                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Catchment Area: [_______________________]               │ │
│ │ CMC: [_______________________]                          │ │
│ │ Date Established: [_______________________]             │ │
│ │ Community Name: [_______________________]               │ │
│ │ Number of Shalom Leaders: [_______________________]     │ │
│ │ Name of Community Leader: [_______________________]     │ │
│ │ Contact Information: [_______________________]          │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                               │
│ [ Submit Questionnaire ]  [ Clear Form ]                    │
└───────────────────────────────────────────────────────────────┘
```

### Step 2: User Fills Section A
**User enters:**
- Catchment Area: "Nairobi North"
- CMC: "CMC-001"
- Date Established: "2020-05-15"
- Community Name: "Hope Community"
- Number of Shalom Leaders: "5"
- Leader Name: "John Doe"
- Contact: "+254701234567"

**Validation:** All fields are marked required (red asterisks shown)

### Step 3: User Reaches Section B
**Section B appears** (now visible after scrolling)

```
┌─ Section B: Submission Type ──────────────────────────────────┐
│ Please select the type of submission you are making.         │
│                                                               │
│ ⭕ Reporting / Planning an Activity or Event              │ │
│    └─ Submit activity or event details                      │
│                                                               │
│ ⭕ Submitting Meeting Minutes / Planning a Meeting        │ │
│    └─ Submit meeting documentation or planning              │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

**User Selects:** "Reporting / Planning an Activity or Event"

### Step 4: Section C Appears (Activity/Event)
**New section shows** with progressive disclosure

```
┌─ Section C: Activity / Event ─────────────────────────────────┐
│ Provide details about your activity or event.               │
│                                                               │
│ Activity Type (Required):                                   │
│ [Planning an Activity/Event ▼]                             │
│                                                               │
│ Program Selection:                                          │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Program Category (Required):                         │  │
│ │ [Select an option... ▼]                             │  │
│ │                                                       │  │
│ │ Options:                                             │  │
│ │ • Transformational Leadership Development Program    │  │
│ │ • Spiritual Discipleship Program                     │  │
│ │ • Economic Productivity Program                      │  │
│ │ • Mentoring the Next Generation                      │  │
│ │ • Responsible Citizenship                           │  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

### Step 5: User Selects Activity Type
**User chooses:** "Planning an Activity/Event"

**Form shows planning-specific fields**

### Step 6: User Selects Program
**User selects:** "Transformational Leadership Development Program"

**Sub-categories appear:**
- Shalom Groups
- Leadership Development
- Networking

**User selects:** "Shalom Groups"

### Step 7: Activity Planning Form Shows
**New form appears** with planning-specific fields

```
┌─ Activity Planning Details ───────────────────────────────────┐
│                                                               │
│ What You Plan to Do (Required):                             │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Describe what you plan to do, why, and how...        │  │
│ │ [                                                    ]│  │
│ │ [  ________________________________________________  ]│  │
│ │ [  ________________________________________________  ]│  │
│ │ [  ________________________________________________  ]│  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
│ Expected Outcomes (Required):                               │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Describe the expected outcomes of this activity...   │  │
│ │ [                                                    ]│  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
│ Resources Needed:                                           │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Facilitators: [_______________________]             │  │
│ │ Materials: [_______________________]                │  │
│ │ Funds: [_______________________]                    │  │
│ │ Equipment: [_______________________]                │  │
│ │ Acquisition Method: [Self ▼]                       │  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
│ How Resources Will Be Used (Required):                     │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Explain how the resources will be utilized...        │  │
│ │ [                                                    ]│  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

### Step 8: User Fills Activity Planning
**User enters:**
- What to do: "Organize monthly Shalom group meetings for community bonding"
- Expected outcomes: "Improved community relationships and spiritual growth"
- Resources needed:
  - Facilitators: "2 trained facilitators"
  - Materials: "Discussion guides and Bible materials"
  - Funds: "50,000 KES"
  - Acquisition: "Possibilities Africa"
- How used: "Materials will guide discussions, funds for refreshments"

### Step 9: User Submits
**User clicks:** "Submit Questionnaire"

**Form validates:**
- All Section A fields: ✅
- Submission type: ✅ (Activity)
- Activity type: ✅ (Planning)
- Program category: ✅
- Program option: ✅
- Planning fields: ✅ (all required)

### Step 10: Success State
**If validation passes:**

```
┌─ Success Message ──────────────────────────────────────────────┐
│ ✓ Form submitted successfully!                                │
└────────────────────────────────────────────────────────────────┘
```

**Then:**
1. Button shows loading state
2. Data sent to backend
3. Success message appears
4. Message auto-hides after 3 seconds

## 🔀 Alternative Flow: Meeting Submission

### Steps 1-2: Same (Sections A & B)

### Step 3: User Selects Meeting Option
**In Section B**, user selects: "Submitting Meeting Minutes / Planning a Meeting"

### Step 4: Section D Appears (Meeting)
```
┌─ Section D: Meeting Module ───────────────────────────────────┐
│ Submit meeting planning or minutes documentation.            │
│                                                               │
│ Meeting Type (Required):                                    │
│ [Meeting Planning ▼]                                       │
│                                                               │
│ With options:                                               │
│ • Meeting Planning                                          │
│ • Meeting Minutes                                           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

### Step 5: Meeting Planning Form
**If "Planning" selected:**
```
┌─ Meeting Planning Details ────────────────────────────────────┐
│                                                               │
│ Meeting Title: [_______________________] (Required)         │
│ Date & Time: [_______ at _____] (Required)                  │
│ Venue: [_______________________] (Required)                 │
│                                                               │
│ Agenda: (Required)                                          │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Enter the meeting agenda...                          │  │
│ │ [                                                    ]│  │
│ │ [  ________________________________________________  ]│  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

### Alternative: Meeting Minutes Form
**If "Minutes" selected:**
```
┌─ Meeting Minutes Details ─────────────────────────────────────┐
│                                                               │
│ Meeting Title: [_______________________] (Required)         │
│ Agenda: [...textarea...] (Required)                         │
│ Key Takeaways: [...textarea...] (Required)                  │
│ Follow-up Actions: [...textarea...] (Required)              │
│                                                               │
│ Attendance List:                                            │
│ ┌───────────────────────────────────────────────────────┐  │
│ │ Name: [_________________]                           │  │
│ │ Role: [_________________]                           │  │
│ │ Signature: [_________________]                      │  │
│ │ [+ Add Attendee]                                    │  │
│ ├───────────────────────────────────────────────────────┤  │
│ │ Attendee List:                                      │  │
│ │ ┌──────────────┬──────────┬──────────┬─────────┐   │  │
│ │ │ Name         │ Role     │ Sig      │ Action  │   │  │
│ │ ├──────────────┼──────────┼──────────┼─────────┤   │  │
│ │ │ John Doe     │ Leader   │ JD       │ Remove  │   │  │
│ │ │ Jane Smith   │ Treasurer│          │ Remove  │   │  │
│ │ └──────────────┴──────────┴──────────┴─────────┘   │  │
│ └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## ❌ Error Handling

### Missing Required Fields
**User tries to submit without completing Section A:**

```
┌─ Section A: Community Information ────────────────────────────┐
│                                                               │
│ Catchment Area: [______________] ❌ (Catchment area required)│
│ CMC: [______________] ❌ (CMC required)                     │
│ Date Established: [______________] ❌ (required)            │
│ Community Name: [______________] ❌ (required)              │
│ Number of Shalom Leaders: [__] ❌ (required)                │
│ Name of Community Leader: [______________] ❌ (required)    │
│ Contact Information: [______________] ❌ (required)         │
│                                                               │
└───────────────────────────────────────────────────────────────┘

┌─ Error ───────────────────────────────────────────────────────┐
│ ✗ Please correct the errors above and try again.            │
└───────────────────────────────────────────────────────────────┘
```

### Missing Submission Type
```
┌─ Error ───────────────────────────────────────────────────────┐
│ ❌ Please select a submission type                           │
└───────────────────────────────────────────────────────────────┘
```

## 🔄 Conditional Rendering Flow

```
Form Loads
    ↓
User fills Section A (Community Info)
    ↓
Section B appears (Submission Type selector)
    ↓
User selects type
    ├─→ "Activity" → Section C appears (Activity/Event)
    │       ↓
    │   User selects activity type
    │       ↓
    │   User selects program
    │       ↓
    │   Appropriate form shows (Planning/Reporting)
    │
    └─→ "Meeting" → Section D appears (Meeting Module)
            ↓
        User selects meeting type
            ↓
        Appropriate form shows (Planning/Minutes)
                ↓
            If Minutes: Attendance table appears
                ↓
            User can add/remove attendees
```

## 📱 Mobile View

### Section Stacking
All form sections stack vertically on mobile:
- Community info inputs: 1 column
- Activity sections: Single column
- Program selectors: Stack vertically
- Button group: Full width buttons

### Responsive Breakpoints
- **Mobile (320px+):** Full width, single columns
- **Tablet (768px+):** 2-column grids where appropriate
- **Desktop (1024px+):** Multi-column adaptive layout

## 🎨 Visual States

### Normal Input
```
Label *
[______________________]
Help text in gray
```

### Error State
```
Label *
[______________________] ← Red border
Error message in red
```

### Focused State
```
Label *
[▌_____________________] ← Primary color border
                          Cursor blinking
```

### Disabled State
```
Label *
[______________________] ← Grayed out
                          Cursor: not-allowed
```

## 🔔 Validation Flow

**Step-by-Step Validation:**
1. User fills field
2. No real-time validation (validates on submit)
3. User clicks Submit
4. Form validates all sections
5. If errors: Shows error messages and focuses first error
6. If valid: Submits and shows success/loading state

## 💾 Form Data Persistence

Current implementation:
- ⚠️ **Does NOT persist** across page reloads
- Can be enhanced with:
  - localStorage (client-side draft)
  - autosave to backend
  - draft submission

## 🔐 Security & Privacy

- No sensitive data shown in plain text
- Phone/email validated format
- All data validated server-side
- No client-side storage by default
- Ready for HTTPS transmission

---

**This visual guide helps understand the complete user experience through the form.**

For implementation details, see `QUESTIONNAIRE_GUIDE.md`
For integration steps, see `QUESTIONNAIRE_INTEGRATION.md`
