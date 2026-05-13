---
id: 1
title: Create teacher dashboard spec
stage: spec
date: 2026-01-21
surface: agent
model: claude-sonnet-4-5-20250929
feature: teacher-dashboard
branch: 1-teacher-dashboard
user:
command: /sp.specify
labels: [specification, teacher-dashboard, ui]
links:
  spec: ../specs/1-teacher-dashboard/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - ../specs/1-teacher-dashboard/spec.md
 - ../specs/1-teacher-dashboard/checklists/requirements.md
tests:

---

## Prompt

# 🎨 Part 5: Teacher Dashboard - Premium Professional UI Specification

**Project:** LearnFlow Hackathon III
**Priority:** P1 - Critical
**Focus:** World-Class UI/UX with Complete Functionality
**Timeline:** 3-4 days

---

## ⚠️ CRITICAL REQUIREMENTS

### 🚨 NON-NEGOTIABLE RULES:

1. **DO NOT TOUCH STUDENT FILES**
   - ❌ Do NOT modify anything in `app/(dashboard)/`
   - ❌ Do NOT touch `components/chat/`, `components/code-editor/`, `components/exercises/`
   - ❌ Do NOT remove any existing student components
   - ✅ Create ALL teacher files in separate directories

2. **WORKING LINKS MANDATORY**
   - ✅ Every button MUST navigate correctly
   - ✅ Every menu item MUST route to actual pages
   - ✅ Sidebar navigation MUST work
   - ✅ Breadcrumbs MUST show correct paths
   - ✅ All `href` attributes MUST have valid routes

3. **PROFESSIONAL UI REQUIRED**
   - ✅ Use proven color schemes (not random colors)
   - ✅ Consistent spacing throughout
   - ✅ Professional typography hierarchy
   - ✅ Proper glassmorphic effects
   - ✅ Smooth animations everywhere
   - ✅ Real icons from Lucide React

4. **COMPLETE COMPONENTS**
   - ✅ Navbar with ALL features (search, notifications, profile)
   - ✅ Sidebar with ALL menu items working
   - ✅ Charts with REAL data visualization
   - ✅ Tables with sorting and filtering
   - ✅ Modals and dialogs functional
   - ✅ Toast notifications on actions

---

## 📁 STRICT DIRECTORY STRUCTURE

```
frontend/
├── src/
│   ├── app/
│   │   ├── (dashboard)/          # ❌ DO NOT TOUCH - Student UI
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── chat/
│   │   │   ├── code/
│   │   │   └── ...
│   │   │
│   │   ├── (teacher)/            # ✅ NEW - Teacher Dashboard
│   │   │   ├── layout.tsx        # Teacher-specific layout
│   │   │   ├── page.tsx          # Teacher home/overview
│   │   │   │
│   │   │   ├── students/
│   │   │   │   ├── page.tsx      # Student list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx  # Individual student detail
│   │   │   │
│   │   │   ├── classes/
│   │   │   │   ├── page.tsx      # Class management
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx  # Class detail
│   │   │   │
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx      # Learning analytics
│   │   │   │
│   │   │   ├── exercises/
│   │   │   │   ├── page.tsx      # Exercise creator
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx  # New exercise form
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx  # Exercise detail
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx # Edit exercise
│   │   │   │
│   │   │   ├── struggles/
│   │   │   │   └── page.tsx      # Student struggles alerts
│   │   │   │
│   │   │   ├── topics/
│   │   │   │   ├── page.tsx      # Curriculum management
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx  # Topic detail
│   │   │   │
│   │   │   └── settings/
│   │   │       └── page.tsx      # Teacher settings
│   │   │
│   │   └── api/
│   │       └── teacher/          # ✅ NEW - Teacher API routes
│   │           ├── students/
│   │           │   └── route.ts
│   │           ├── classes/
│   │           │   └── route.ts
│   │           ├── analytics/
│   │           │   └── route.ts
│   │           └── exercises/
│   │               └── route.ts
│   │
│   └── components/
│       ├── teacher/              # ✅ NEW - Teacher Components
│       │   ├── layout/
│       │   │   ├── teacher-sidebar.tsx
│       │   │   ├── teacher-navbar.tsx
│       │   │   └── mobile-nav.tsx
│       │   │
│       │   ├── students/
│       │   │   ├── student-list.tsx
│       │   │   ├── student-card.tsx
│       │   │   ├── student-detail.tsx
│       │   │   ├── student-progress.tsx
│       │   │   └── student-activity.tsx
│       │   │
│       │   ├── classes/
│       │   │   ├── class-list.tsx
│       │   │   ├── class-card.tsx
│       │   │   ├── class-detail.tsx
│       │   │   └── class-roster.tsx
│       │   │
│       │   ├── analytics/
│       │   │   ├── overview-stats.tsx
│       │   │   ├── class-performance.tsx
│       │   │   ├── topic-mastery.tsx
│       │   │   ├── engagement-chart.tsx
│       │   │   ├── completion-funnel.tsx
│       │   │   └── trend-analysis.tsx
│       │   │
│       │   ├── exercises/
│       │   │   ├── exercise-creator.tsx
│       │   │   ├── exercise-form.tsx
│       │   │   ├── exercise-preview.tsx
│       │   │   ├── test-case-builder.tsx
│       │   │   └── difficulty-selector.tsx
│       │   │
│       │   ├── struggles/
│       │   │   ├── struggle-alerts.tsx
│       │   │   ├── struggle-card.tsx
│       │   │   ├── intervention-form.tsx
│       │   │   └── alert-filters.tsx
│       │   │
│       │   └── shared/
│       │       ├── data-table.tsx         # Reusable table with sort/filter
│       │       ├── stats-card.tsx         # Metric display card
│       │       ├── trend-indicator.tsx    # Up/down trend arrows
│       │       ├── filter-bar.tsx         # Search + filters
│       │       └── export-button.tsx      # CSV/PDF export
│       │
│       └── ui/                   # ❌ DO NOT MODIFY - Shared shadcn components
```

---

## 🎨 PROFESSIONAL COLOR SYSTEM

### ✅ APPROVED COLOR PALETTE

**Primary Colors:**
```css
/* Teacher Brand Colors - Professional Blue/Teal */
--teacher-primary: 14 100% 57%        /* Cyan #0EA5E9 - Primary actions */
--teacher-primary-dark: 199 89% 48%   /* Deep Blue #0284C7 - Hover states */
--teacher-accent: 168 76% 42%         /* Teal #14B8A6 - Success/highlights */
--teacher-warning: 25 95% 53%         /* Orange #F97316 - Warnings */
--teacher-danger: 0 84% 60%           /* Red #EF4444 - Alerts */
--teacher-info: 217 91% 60%           /* Blue #3B82F6 - Info */
```

**Backgrounds:**
```css
/* Light Mode */
--teacher-bg-primary: 0 0% 100%       /* Pure white #FFFFFF */
--teacher-bg-secondary: 210 40% 98%   /* Off-white #F8FAFC */
--teacher-bg-tertiary: 214 32% 91%    /* Light gray #E2E8F0 */

/* Dark Mode */
--teacher-bg-primary: 222 47% 11%     /* Dark slate #1E293B */
--teacher-bg-secondary: 217 33% 17%   /* Darker slate #0F172A */
--teacher-bg-tertiary: 215 28% 17%    /* Card background #334155 */
```

**Text Colors:**
```css
/* Light Mode */
--teacher-text-primary: 222 47% 11%   /* Almost black */
--teacher-text-secondary: 215 16% 47% /* Gray */
--teacher-text-muted: 215 20% 65%     /* Light gray */

/* Dark Mode */
--teacher-text-primary: 210 40% 98%   /* Off-white */
--teacher-text-secondary: 215 20% 65% /* Light gray */
--teacher-text-muted: 215 16% 47%     /* Gray */
```

**Chart Colors (Data Visualization):**
```css
/* Multi-series charts */
--chart-1: 14 100% 57%    /* Cyan - Primary metric */
--chart-2: 168 76% 42%    /* Teal - Secondary metric */
--chart-3: 25 95% 53%     /* Orange - Comparison */
--chart-4: 142 76% 36%    /* Green - Success rate */
--chart-5: 262 83% 58%    /* Purple - Advanced stats */
```

### ❌ COLORS TO AVOID
- ❌ Random hex codes (#FF00FF, #123456)
- ❌ Neon colors
- ❌ Pure black backgrounds (#000000)
- ❌ Low contrast combinations
- ❌ More than 5 chart colors

---

## 🎯 TEACHER DASHBOARD PAGES - COMPLETE SPECIFICATIONS

### 📊 Page 1: Teacher Overview/Home (`app/(teacher)/page.tsx`)

**Route:** `/teacher` or `/teacher/dashboard`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ Navbar: [Logo] [Search] [🔔] [👤]                          │
├──────┬──────────────────────────────────────────────────────┤
│      │  📊 Teacher Dashboard - Overview                     │
│      │  ┌─────────────────────────────────────────────┐    │
│ Side │  │ Stats Cards (4 cards in row)                │    │
│ bar  │  │ [📚 Total Students] [✅ Avg Completion]     │    │
│      │  │ [⚡ Active Now] [🎯 Mastery Rate]           │    │
│ [🏠] │  └─────────────────────────────────────────────┘    │
│ [👥] │                                                      │
│ [📖] │  ┌─────────────────────┬─────────────────────┐     │
│ [📈] │  │ Class Performance   │ Recent Activity     │     │
│ [⚠️] │  │ (Line Chart)        │ (Timeline)          │     │
│ [📝] │  │                     │ • Maya: Completed.. │     │
│ [⚙️] │  │                     │ • Ahmed: Struggled..│     │
│      │  └─────────────────────┴─────────────────────┘     │
│      │                                                      │
│      │  ┌─────────────────────────────────────────────┐    │
│      │  │ Top Performing Students (Table)             │    │
│      │  │ Name | Progress | Exercises | Last Active  │    │
│      │  └─────────────────────────────────────────────┘    │
└──────┴──────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Stats Cards** (`components/teacher/shared/stats-card.tsx`)
   - Display: Title, Value, Trend (+/- %), Icon
   - Colors: Cyan background for primary stats
   - Animation: Count-up effect on numbers
   - Hover: Subtle scale(1.02) + shadow

2. **Class Performance Chart** (`components/teacher/analytics/class-performance.tsx`)
   - Type: Line chart (Recharts)
   - Data: Average completion % over last 30 days
   - X-axis: Dates
   - Y-axis: Percentage (0-100%)
   - Tooltip: Show exact values
   - Responsive: Auto-resize

3. **Recent Activity Timeline** (`components/teacher/shared/activity-timeline.tsx`)
   - List of recent student actions
   - Icon indicators (✅ completed, ⚠️ struggled, 💬 asked)
   - Timestamps (relative: "2 hours ago")
   - Click to view student detail
   - Limit: Show 10 most recent

4. **Top Students Table** (`components/teacher/shared/data-table.tsx`)
   - Columns: Avatar, Name, Progress Bar, Exercises Count, Last Active
   - Sorting: Click column headers
   - Pagination: 10 per page
   - Row hover: Highlight
   - Click row: Navigate to student detail

**API Integration:**
```typescript
// app/api/teacher/overview/route.ts
GET /api/teacher/overview
Response: {
  stats: {
    totalStudents: number,
    avgCompletion: number,
    activeNow: number,
    masteryRate: number
  },
  performanceData: Array<{date: string, value: number}>,
  recentActivity: Array<{
    student: string,
    action: string,
    timestamp: string,
    type: 'success' | 'warning' | 'info'
  }>,
  topStudents: Array<{
    id: string,
    name: string,
    progress: number,
    exercisesCompleted: number,
    lastActive: string
  }>
}
```

**Links That MUST Work:**
- Sidebar "Students" → `/teacher/students`
- Sidebar "Classes" → `/teacher/classes`
- Sidebar "Analytics" → `/teacher/analytics`
- Sidebar "Struggles" → `/teacher/struggles`
- Student name click → `/teacher/students/[id]`
- "View All Students" button → `/teacher/students`

---

### 👥 Page 2: Student Management (`app/(teacher)/students/page.tsx`)

**Route:** `/teacher/students`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ 📚 Students Management                                      │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ [🔍 Search students...] [Filter ▼] [Sort ▼] [+ Add]   │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌──────────┬──────────┬──────────┬──────────┐              │
│ │ Card     │ Card     │ Card     │ Card     │ Grid View   │
│ │ ┌─────┐  │ ┌─────┐  │ ┌─────┐  │ ┌─────┐  │              │
│ │ │ 👤  │  │ │ 👤  │  │ │ 👤  │  │ │ 👤  │  │              │
│ │ │Maya │  │ │Ahmed│  │ │Sara │  │ │Ali  │  │              │
│ │ ├─────┤  │ ├─────┤  │ ├─────┤  │ ├─────┤  │              │
│ │ │▓▓▓░ │  │ │▓▓░░ │  │ │▓▓▓▓│  │ │▓░░░ │  │              │
│ │ │75%  │  │ │45%  │  │ │95%  │  │ │20%  │  │              │
│ │ └─────┘  │ └─────┘  │ └─────┘  │ └─────┘  │              │
│ └──────────┴──────────┴──────────┴──────────┘              │
│                                                              │
│ [Toggle to Table View] →                                    │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ Name ↑ | Class | Progress | Ex. Done | Status | View  │ │
│ │ Maya   | CS-A  | ▓▓▓░ 75% | 15/20    | Active | [👁️] │ │
│ │ Ahmed  | CS-A  | ▓▓░░ 45% | 8/20     | Active | [👁️] │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ [← Prev] Page 1 of 5 [Next →]                              │
└─────────────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Filter Bar** (`components/teacher/shared/filter-bar.tsx`)
   - Search input with debounce (300ms)
   - Filter dropdown: Class, Status (Active/Inactive), Progress Range
   - Sort dropdown: Name, Progress, Last Active
   - "Add Student" button → Opens modal
   - Clear filters button

2. **Student Card** (`components/teacher/students/student-card.tsx`)
   - Avatar (fallback to initials)
   - Name (bold, 18px)
   - Class badge (small, blue)
   - Progress bar (animated, shows %)
   - Last active timestamp
   - Quick stats: Exercises done, Streak
   - Click → Navigate to `/teacher/students/[id]`
   - Hover: Lift effect (translateY(-4px) + shadow)

3. **Student Table** (`components/teacher/shared/data-table.tsx`)
   - Sortable columns
   - Inline progress bars
   - Status badges (green for active, gray for inactive)
   - Action buttons: View, Message, Export
   - Bulk selection with checkboxes
   - Export selected to CSV

4. **Add Student Modal** (shadcn Dialog)
   - Form fields: Name, Email, Class, Initial Topics
   - Validation with Zod
   - Submit → POST /api/teacher/students
   - Success → Toast + refresh list

**View Toggle:**
- Button to switch between Grid and Table
- Persist preference in localStorage
- Smooth transition animation

**Pagination:**
- 12 students per page (grid)
- 20 students per page (table)
- Previous/Next buttons
- Page number display
- Jump to page input

**Links That MUST Work:**
- Student card → `/teacher/students/[id]`
- "View" button → `/teacher/students/[id]`
- Filter "Class: CS-A" → Filters to that class
- "Add Student" → Opens modal (working form)

---

### 🎓 Page 3: Student Detail (`app/(teacher)/students/[id]/page.tsx`)

**Route:** `/teacher/students/maya-123`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ ← Back to Students | Maya Ahmed                            │
│                                                              │
│ ┌──────────────────┬─────────────────────────────────────┐ │
│ │ Profile Card     │ Quick Actions                       │ │
│ │ ┌────────────┐   │ [💬 Message] [📊 Report] [⚙️ Edit] │ │
│ │ │    👤      │   │                                      │ │
│ │ │  Avatar    │   └──────────────────────────────────────┘ │
│ │ └────────────┘                                           │ │
│ │ Maya Ahmed                                               │ │
│ │ Class: CS-A                                              │ │
│ │ Joined: Jan 2026                                         │ │
│ └──────────────────                                        │ │
│                                                              │
│ [Tabs: Overview | Progress | Activity | Exercises]         │
│                                                              │
│ ┌──────────────────────────────────────────────────────────┤
│ │ TAB: Overview                                            │
│ │                                                           │
│ │ ┌─────────┬─────────┬─────────┬─────────┐              │
│ │ │ Total   │ Streak  │ Mastery │ Rank    │ Stats        │
│ │ │ 45h     │ 12 days │ 75%     │ #3/50   │              │
│ │ └─────────┴─────────┴─────────┴─────────┘              │
│ │                                                           │
│ │ ┌───────────────────────────────────────┐               │
│ │ │ Learning Progress (Line Chart)        │               │
│ │ │ Shows completion % over time          │               │
│ │ └───────────────────────────────────────┘               │
│ │                                                           │
│ │ ┌───────────────────────────────────────┐               │
│ │ │ Topic Mastery (Horizontal Bars)       │               │
│ │ │ Variables    ████████░░ 80%           │               │
│ │ │ Loops        ██████░░░░ 60%           │               │
│ │ │ Functions    ████░░░░░░ 40%           │               │
│ │ └───────────────────────────────────────┘               │
│ └──────────────────────────────────────────────────────────┘
│                                                              │
│ ┌──────────────────────────────────────────────────────────┤
│ │ TAB: Activity                                            │
│ │                                                           │
│ │ ┌──────────────────────────────────────┐                │
│ │ │ Timeline                              │                │
│ │ │ ● Completed FizzBuzz - 2h ago        │                │
│ │ │ ⚠️ Struggled with Functions - 5h ago │                │
│ │ │ ● Asked about Loops - 1d ago         │                │
│ │ │ ● Started Variables topic - 2d ago   │                │
│ │ └──────────────────────────────────────┘                │
│ └──────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Profile Header** (`components/teacher/students/student-detail.tsx`)
   - Large avatar
   - Name, class, join date
   - Quick action buttons (functional)
   - Edit button → Opens edit modal

2. **Tabs Navigation** (shadcn Tabs)
   - Overview, Progress, Activity, Exercises
   - Active tab indicator (cyan underline)
   - Keyboard navigation (arrow keys)

3. **Stats Grid** (`components/teacher/shared/stats-card.tsx` reused)
   - 4 cards: Study time, Streak, Mastery %, Class rank
   - Icons for each stat
   - Trend indicators

4. **Progress Chart** (`components/teacher/analytics/student-progress.tsx`)
   - Line chart showing daily completion %
   - Last 30 days
   - Tooltips on hover
   - Responsive

5. **Topic Mastery Bars** (`components/teacher/students/student-progress.tsx`)
   - Horizontal progress bars
   - Topic name + percentage
   - Color-coded by mastery level:
     * 80-100%: Green
     * 60-79%: Cyan
     * 40-59%: Orange
     * 0-39%: Red
   - Click → Topic detail

6. **Activity Timeline** (`components/teacher/shared/activity-timeline.tsx`)
   - Chronological list
   - Icons based on action type
   - Relative timestamps
   - Infinite scroll or pagination

**API Integration:**
```typescript
// app/api/teacher/students/[id]/route.ts
GET /api/teacher/students/maya-123
Response: {
  id: string,
  name: string,
  avatar: string,
  class: string,
  joinDate: string,
  stats: {
    studyTime: number,
    streak: number,
    mastery: number,
    rank: number
  },
  progressData: Array<{date: string, completion: number}>,
  topicMastery: Array<{topic: string, mastery: number}>,
  recentActivity: Array<{
    action: string,
    timestamp: string,
    type: string
  }>
}
```

**Links That MUST Work:**
- "← Back to Students" → `/teacher/students`
- "Message" button → Opens message modal
- "Report" button → Generates PDF report
- Topic name → `/teacher/topics/[slug]`
- Exercise in activity → `/teacher/exercises/[id]`

---

### 📈 Page 4: Analytics Dashboard (`app/(teacher)/analytics/page.tsx`)

**Route:** `/teacher/analytics`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ 📊 Learning Analytics                                       │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ [📅 Date Range: Last 30 Days ▼] [📥 Export Report]    │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┤
│ │ Class Performance Overview                              │
│ │                                                          │
│ │ ┌──────────────────────────────────────────────────┐   │
│ │ │ Completion Rate Over Time (Area Chart)           │   │
│ │ │ Shows % of exercises completed daily             │   │
│ │ │ Multiple classes overlaid with different colors  │   │
│ │ └──────────────────────────────────────────────────┘   │
│ └──────────────────────────────────────────────────────────┘
│                                                              │
│ ┌──────────────┬──────────────┬──────────────┐            │
│ │ Topic        │ Engagement   │ Struggle     │            │
│ │ Mastery      │ Heatmap      │ Points       │            │
│ │ (Bar Chart)  │ (Calendar)   │ (Table)      │            │
│ │              │              │              │            │
│ │ Loops  ████  │ [Calendar]   │ Functions 15 │            │
│ │ Vars   █████ │  M T W T F   │ Loops     8  │            │
│ │ Funcs  ███   │  ░ ▓ ▓ ░ ▓   │ Classes   5  │            │
│ └──────────────┴──────────────┴──────────────┘            │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┤
│ │ Student Distribution (Pie Chart)                        │
│ │ Beginner: 30% | Intermediate: 50% | Advanced: 20%      │
│ └──────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Date Range Picker** (shadcn Popover + Calendar)
   - Presets: Last 7 days, 30 days, 90 days, Custom
   - Calendar for custom range
   - Apply button
   - onChange → Refetch data

2. **Completion Rate Chart** (`components/teacher/analytics/completion-funnel.tsx`)
   - Area chart (Recharts)
   - Multiple series (one per class)
   - Legend with class names
   - Gradient fills
   - Responsive

3. **Topic Mastery Bar Chart** (`components/teacher/analytics/topic-mastery.tsx`)
   - Horizontal bars
   - All topics in curriculum
   - Average mastery % across all students
   - Sorted by mastery (highest first)
   - Click → Topic detail

4. **Engagement Heatmap** (`components/teacher/analytics/engagement-chart.tsx`)
   - Calendar grid (like GitHub contributions)
   - Color intensity based on activity
   - Tooltip: "X students active on Date"
   - Last 90 days

5. **Struggle Points Table** (`components/teacher/analytics/struggle-table.tsx`)
   - Topics with most struggles
   - Count of students struggling
   - Action button "Create Intervention"
   - Sortable

6. **Distribution Pie Chart** (`components/teacher/shared/pie-chart.tsx`)
   - Shows beginner/intermediate/advanced split
   - Interactive: Click segment → Filter students
   - Percentage labels
   - Legend

**Export Report:**
- Button generates PDF
- Includes all charts as images
- Table data as formatted text
- Date range in header
- Teacher name + school logo

**Links That MUST Work:**
- Topic in bar chart → `/teacher/topics/[slug]`
- "Create Intervention" → Opens modal
- Click pie segment → `/teacher/students?level=beginner`

---

### ⚠️ Page 5: Struggle Alerts (`app/(teacher)/struggles/page.tsx`)

**Route:** `/teacher/struggles`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ ⚠️ Student Struggles & Interventions                        │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ [🔍 Search] [Filter by Topic ▼] [Priority ▼] [Mark All]│ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌──────────────────────────────────────────────────────────┤
│ │ ⚠️ HIGH PRIORITY (Unresolved: 3)                         │
│ │                                                           │
│ │ ┌────────────────────────────────────────────────────┐  │
│ │ │ 🔴 Maya Ahmed - Functions                          │  │
│ │ │ Struggled 3 times in last 24 hours                │  │
│ │ │ Error: NameError on variable scope                 │  │
│ │ │ [View Chat] [Send Message] [Mark Resolved]        │  │
│ │ └────────────────────────────────────────────────────┘  │
│ │                                                           │
│ │ ┌────────────────────────────────────────────────────┐  │
│ │ │ 🟠 Ahmed Khan - Loops                              │  │
│ │ │ Struggled 2 times in last 48 hours                │  │
│ │ │ Issue: for loop syntax errors                      │  │
│ │ │ [View Chat] [Send Message] [Mark Resolved]        │  │
│ │ └────────────────────────────────────────────────────┘  │
│ └──────────────────────────────────────────────────────────┘
│                                                              │
│ ┌──────────────────────────────────────────────────────────┤
│ │ ✅ RESOLVED (Last 7 days: 12)                            │
│ │                                                           │
│ │ ┌────────────────────────────────────────────────────┐  │
│ │ │ ✓ Sara Ali - Variables (Resolved 2h ago)           │  │
│ │ │ Intervention: Sent clarification message           │  │
│ │ │ [View Details]                                     │  │
│ │ └────────────────────────────────────────────────────┘  │
│ └──────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Struggle Alert Card** (`components/teacher/struggles/struggle-card.tsx`)
   - Priority indicator (red/orange/yellow dot)
   - Student name (clickable → student detail)
   - Topic (clickable → topic page)
   - Struggle count + timeframe
   - Error/issue description
   - Action buttons (working links)
   - Timestamp

2. **Filter Bar** (reuse `filter-bar.tsx`)
   - Search by student name
   - Filter by topic
   - Filter by priority (High/Medium/Low)
   - Filter by status (Unresolved/Resolved)

3. **Intervention Modal** (shadcn Dialog)
   - Opens on "Send Message"
   - Template messages (select or custom)
   - Preview message
   - Send button → POST /api/teacher/interventions
   - Marks alert as resolved

4. **Bulk Actions**
   - Select multiple alerts (checkbox)
   - "Mark All as Resolved" button
   - Confirmation dialog

**Real-time Updates:**
- Use WebSocket or polling (5 sec interval)
- New alerts slide in with animation
- Toast notification on new alert
- Badge count in sidebar

**Links That MUST Work:**
- Student name → `/teacher/students/[id]`
- Topic → `/teacher/topics/[slug]`
- "View Chat" → Shows student's chat history modal
- "Send Message" → Opens intervention form
- "Mark Resolved" → Updates status

---

### 📝 Page 6: Exercise Creator (`app/(teacher)/exercises/create/page.tsx`)

**Route:** `/teacher/exercises/create`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ ← Back | Create New Exercise                                │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ Step 1: Basic Info                                     │ │
│ │                                                         │ │
│ │ Exercise Title: [___________________________]          │ │
│ │                                                         │ │
│ │ Description:                                            │ │
│ │ [Text area for instructions]                           │ │
│ │                                                         │ │
│ │ Topic: [Dropdown: Loops ▼]                            │ │
│ │                                                         │ │
│ │ Difficulty: [○ Easy ● Medium ○ Hard]                  │ │
│ │                                                         │ │
│ │ Estimated Time: [15] minutes                           │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ Step 2: Code Template                                  │ │
│ │                                                         │ │
│ │ ┌──────────────────────────────────────────────────┐  │ │
│ │ │ # Monaco Editor                                   │  │ │
│ │ │ def solution():                                   │  │ │
│ │ │     # Your code here                              │  │ │
│ │ │     pass                                          │  │ │
│ │ └──────────────────────────────────────────────────┘  │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ Step 3: Test Cases                                     │ │
│ │                                                         │ │
│ │ ┌──────────────────────────────────────────────────┐  │ │
│ │ │ Test Case 1:                                      │  │ │
│ │ │ Input: [5]                                        │  │ │
│ │ │ Expected Output: [120]                            │  │ │
│ │ │ [✓ Visible to students] [🗑️ Remove]              │  │ │
│ │ └──────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ [+ Add Test Case]                                      │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                              │
│ [💾 Save Draft] [👁️ Preview] [✅ Publish Exercise]         │
└─────────────────────────────────────────────────────────────┘
```

**Components Required:**

1. **Exercise Form** (`components/teacher/exercises/exercise-form.tsx`)
   - React Hook Form + Zod validation
   - Multi-step wizard (3 steps)
   - Progress indicator at top
   - Next/Previous buttons
   - Save draft functionality

2. **Monaco Editor** (reuse from code playground)
   - Python syntax
   - Template code pre-filled
   - Editable

3. **Test Case Builder** (`components/teacher/exercises/test-case-builder.tsx`)
   - Add/remove test cases
   - Input/output fields
   - Toggle visibility (some hidden from students)
   - Drag to reorder
   - Validation (required minimum 3 test cases)

4. **Difficulty Selector** (`components/teacher/exercises/difficulty-selector.tsx`)
   - Radio buttons: Easy/Medium/Hard
   - Visual icons
   - Color-coded

5. **Preview Modal**
   - Shows how students will see exercise
   - Test run with sample solution
   - Close or go back to edit

**Validation Rules:**
- Title: Required, 10-100 chars
- Description: Required, 50-500 chars
- Topic: Required (from dropdown)
- Code template: Required
- Test cases: Minimum 3, at least 1 visible

**API Integration:**
```typescript
// app/api/teacher/exercises/route.ts
POST /api/teacher/exercises
Body: {
  title: string,
  description: string,
  topic: string,
  difficulty: 'easy' | 'medium' | 'hard',
  estimatedTime: number,
  codeTemplate: string,
  testCases: Array<{
    input: string,
    expectedOutput: string,
    visible: boolean
  }>
}
```

**Links That MUST Work:**
- "← Back" → `/teacher/exercises`
- "Save Draft" → Saves to drafts, stays on page
- "Preview" → Opens preview modal
- "Publish" → Creates exercise, redirect to `/teacher/exercises`

---

## 🧩 SHARED COMPONENTS - DETAILED SPECIFICATIONS

### 1. Teacher Sidebar (`components/teacher/layout/teacher-sidebar.tsx`)

**Features:**
- ✅ Collapsible (280px → 80px)
- ✅ Keyboard shortcut: Cmd/Ctrl + B
- ✅ Glassmorphic background
- ✅ Active route highlighting
- ✅ Smooth animations (300ms ease-out)

**Menu Items:**
```typescript
const menuItems = [
  {
    icon: LayoutDashboard,
    label: 'Overview',
    href: '/teacher',
    badge: null
  },
  {
    icon: Users,
    label: 'Students',
    href: '/teacher/students',
    badge: { count: 45, color: 'blue' }
  },
  {
    icon: BookOpen,
    label: 'Classes',
    href: '/teacher/classes',
    badge: null
  },
  {
    icon: BarChart3,
    label: 'Analytics',
    href: '/teacher/analytics',
    badge: null
  },
  {
    icon: AlertTriangle,
    label: 'Struggles',
    href: '/teacher/struggles',
    badge: { count: 3, color: 'red' }  // Unresolved count
  },
  {
    icon: FileText,
    label: 'Exercises',
    href: '/teacher/exercises',
    badge: null
  },
  {
    icon: BookMarked,
    label: 'Topics',
    href: '/teacher/topics',
    badge: null
  },
  {
    icon: Settings,
    label: 'Settings',
    href: '/teacher/settings',
    badge: null
  },
]
```

**Active State:**
- Current route has cyan left border (4px)
- Background gradient (cyan to transparent)
- Bold text
- Icon color: cyan

**Collapsed State:**
- Show only icons
- Tooltip on hover
- Badge shows as dot

---

### 2. Teacher Navbar (`components/teacher/layout/teacher-navbar.tsx`)

**Layout:**
```
┌────────────────────────────────────────────────────────────┐
│ [☰] LearnFlow Teacher | [🔍 Search] [🔔 3] [☀️/🌙] [👤 ▼] │
└────────────────────────────────────────────────────────────┘
```

**Elements:**

1. **Hamburger Menu** (mobile only)
   - Opens sidebar sheet on mobile
   - Animated (three lines to X)

2. **Breadcrumbs**
   - Shows navigation path
   - Example: Home / Students / Maya Ahmed
   - Clickable links
   - Separator: "/"

3. **Global Search** (Cmd+K)
   - Search icon + placeholder
   - Opens command dialog
   - Search across: Students, Exercises, Topics
   - Recent searches

4. **Notification Bell**
   - Icon with badge (unread count)
   - Dropdown shows notifications
   - Types: Struggle alerts, Student milestones
   - Mark as read
   - "View All" → Notifications page

5. **Theme Toggle**
   - Sun/Moon icon
   - Smooth transition
   - Persists preference

6. **User Menu**
   - Avatar + name
   - Dropdown:
     * Profile
     * Settings
     * Switch to Student View
     * Logout

**All dropdowns use shadcn DropdownMenu**

---

### 3. Data Table (`components/teacher/shared/data-table.tsx`)

**Features:**
- ✅ Sortable columns (click header)
- ✅ Filterable (search bar)
- ✅ Selectable rows (checkbox)
- ✅ Pagination (10/20/50 per page)
- ✅ Bulk actions
- ✅ Export to CSV
- ✅ Responsive (horizontal scroll on mobile)

**Example Usage:**
```typescript
<DataTable
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'progress', label: 'Progress', sortable: true, render: (value) => <ProgressBar value={value} /> },
    { key: 'class', label: 'Class', sortable: false },
    { key: 'lastActive', label: 'Last Active', sortable: true },
    { key: 'actions', label: '', render: (row) => <ActionButtons row={row} /> },
  ]}
  data={students}
  onRowClick={(row) => router.push(`/teacher/students/${row.id}`)}
  bulkActions={[
    { label: 'Export Selected', onClick: exportStudents },
    { label: 'Send Message', onClick: sendBulkMessage },
  ]}
/>
```

**Styling:**
- Header: Sticky, bold, cyan on hover
- Rows: Zebra striping (alternate bg), hover highlight
- Borders: Subtle gray
- Responsive: Stack on mobile or horizontal scroll

---

### 4. Stats Card (`components/teacher/shared/stats-card.tsx`)

**Design:**
```
┌────────────────────────┐
│ 📚                     │
│ Total Students         │
│ 45                     │
│ +5% from last month ↗  │
└────────────────────────┘
```

**Props:**
```typescript
interface StatsCardProps {
  icon: LucideIcon
  title: string
  value: string | number
  trend?: { value: number, direction: 'up' | 'down' }
  color?: 'cyan' | 'teal' | 'orange' | 'red'
}
```

**Features:**
- Gradient background (subtle)
- Icon in top-right
- Large value (36px, bold)
- Trend indicator with arrow
- Hover: Slight lift effect
- Count-up animation on mount

---

### 5. Chart Components (all use Recharts)

**Requirements for ALL charts:**
- ✅ Responsive container
- ✅ Tooltips on hover
- ✅ Legend (if multi-series)
- ✅ Grid lines (subtle)
- ✅ Smooth animations
- ✅ Color scheme from teacher palette
- ✅ Loading skeleton while data fetches
- ✅ Empty state if no data

**Line Chart:**
- Curved lines
- Area fill (gradient)
- Dot markers on data points

**Bar Chart:**
- Rounded corners on bars
- Hover highlight
- Value labels on top

**Pie Chart:**
- Donut style (center hole)
- Percentage labels
- Interactive (click segment)

---

## 🔗 ROUTING & NAVIGATION - MANDATORY WORKING LINKS

### Navigation Structure:
```
/teacher
  ├── / (overview)
  ├── /students
  │   ├── / (list)
  │   └── /[id] (detail)
  ├── /classes
  │   ├── / (list)
  │   └── /[id] (detail)
  ├── /analytics
  ├── /struggles
  ├── /exercises
  │   ├── / (list)
  │   ├── /create
  │   └── /[id]
  │       ├── / (detail)
  │       └── /edit
  ├── /topics
  │   ├── / (list)
  │   └── /[slug] (detail)
  └── /settings
```

### Every Link Must Have:
```typescript
// ✅ CORRECT (working link)
<Link href="/teacher/students/maya-123">
  View Maya's Profile
</Link>

// ❌ WRONG (broken link)
<a href="#" onClick={() => {}}>
  View Maya's Profile
</a>

// ✅ CORRECT (button with navigation)
<Button onClick={() => router.push('/teacher/students')}>
  View All Students
</Button>

// ❌ WRONG (button that does nothing)
<Button onClick={() => console.log('clicked')}>
  View All Students
</Button>
```

---

## 🎨 ANIMATIONS - REQUIRED EVERYWHERE

### Page Transitions (Framer Motion):
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

### List Stagger:
```typescript
<motion.div variants={staggerContainer}>
  {items.map(item => (
    <motion.div key={item.id} variants={staggerItem}>
      <Card />
    </motion.div>
  ))}
</motion.div>
```

### Hover Effects:
```css
.card {
  transition: all 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(14, 165, 233, 0.2);
}
```

### Count-Up Numbers:
```typescript
import { useCountUp } from 'react-countup'

<span>{countUp(totalStudents)}</span>
```

---

## 📱 RESPONSIVE DESIGN - BREAKPOINTS

```typescript
// Mobile: < 768px
// Tablet: 768px - 1024px
// Desktop: > 1024px

Mobile:
- Sidebar: Overlay drawer (sheet)
- Table: Horizontal scroll or stack
- Charts: Simplified versions
- Cards: Full width

Tablet:
- Sidebar: Collapsed by default
- Table: Reduced columns
- Charts: Scaled down
- Grid: 2 columns

Desktop:
- Sidebar: Expanded by default
- Table: All columns
- Charts: Full features
- Grid: 3-4 columns
```

---

## ✅ FINAL IMPLEMENTATION CHECKLIST

### Must-Have Features (before considering complete):

**Layout & Navigation:**
- [ ] Sidebar with 8 working menu items
- [ ] Navbar with search, notifications, theme, profile
- [ ] Mobile responsive (drawer sidebar)
- [ ] Breadcrumbs on all pages
- [ ] Page transitions animated

**Pages (all functional):**
- [ ] Teacher overview with stats + charts
- [ ] Students list (grid + table view)
- [ ] Student detail with tabs
- [ ] Analytics with multiple charts
- [ ] Struggle alerts with filters
- [ ] Exercise creator (full form)
- [ ] All pages have proper loading states
- [ ] All pages have empty states

**Components:**
- [ ] Stats cards (count-up animation)
- [ ] Data table (sort + filter + pagination)
- [ ] Charts (Line, Bar, Pie, Area)
- [ ] Filter bar (search + dropdowns)
- [ ] Modals/dialogs (functional forms)
- [ ] Toast notifications on actions

**Functionality:**
- [ ] All links navigate correctly
- [ ] Forms submit (even if mock API)
- [ ] Search works (client-side filter ok)
- [ ] Filters apply to data
- [ ] Sorting works in tables
- [ ] Theme toggle works smoothly

**Polish:**
- [ ] Color scheme consistent (cyan/teal)
- [ ] Typography hierarchy clear
- [ ] Spacing consistent (4/8/16/24px)
- [ ] Hover states on interactive elements
- [ ] Loading skeletons for async data
- [ ] No console errors
- [ ] No TypeScript errors

---

## 🚀 IMPLEMENTATION PRIORITY

### Week 1 (Must-Have):
1. Teacher layout (sidebar + navbar)
2. Overview page with stats
3. Students list + detail
4. Analytics dashboard
5. Struggle alerts

### Week 2 (Should-Have):
6. Exercise creator
7. Classes management
8. Topics browser
9. Settings page
10. Polish & animations

---

## 📝 SUCCESS CRITERIA

**Teacher dashboard is complete when:**
1. ✅ Teacher can navigate all pages via sidebar
2. ✅ All charts display data correctly
3. ✅ Student list shows all students with search/filter
4. ✅ Clicking a student opens their detail page
5. ✅ Struggle alerts show and can be resolved
6. ✅ Exercise creator form works end-to-end
7. ✅ Theme toggle works without flicker
8. ✅ All pages are responsive on mobile
9. ✅ No broken links anywhere
10. ✅ UI looks professional (like a $10M product)

---

**End of Part 5 Specification - Teacher Dashboard** 🎓

 just create specification

## Response snapshot

# Feature Specification: Teacher Dashboard - Premium Professional UI

**Feature Branch**: `1-teacher-dashboard`
**Created**: 2026-01-21
**Status**: Draft
**Input**: User description: "Create a premium professional teacher dashboard with complete functionality, including student management, analytics, struggle alerts, exercise creation, and comprehensive UI components."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Teacher Dashboard Overview (Priority: P1)

As a teacher, I want to see an overview of my students' progress, class performance, and recent activity so that I can quickly assess the overall classroom situation and identify areas needing attention.

**Why this priority**: This provides the foundational view that teachers will use most frequently to monitor their classes and students, forming the core of the teacher experience.

**Independent Test**: Teachers can log in and see key metrics like total students, average completion rates, active students, and mastery rates within seconds of accessing the dashboard.

**Acceptance Scenarios**:

1. **Given** a teacher logs into the system, **When** they access the teacher dashboard, **Then** they see an overview page with 4 stats cards showing total students, average completion, active now, and mastery rate
2. **Given** a teacher is on the overview page, **When** they view the class performance chart, **Then** they see a line chart showing average completion percentages over the last 30 days
3. **Given** a teacher is on the overview page, **When** they look at recent activity, **Then** they see a timeline of student actions with appropriate icons and timestamps
4. **Given** a teacher is on the overview page, **When** they view the top performing students table, **Then** they see a sortable table with student names, progress bars, exercises completed, and last active timestamps

---

### User Story 2 - Student Management (Priority: P1)

As a teacher, I want to manage my students by viewing, searching, filtering, and viewing individual student details so that I can monitor each student's progress and intervene when needed.

**Why this priority**: Student management is a core function that teachers need to perform regularly to track individual student progress and provide personalized support.

**Independent Test**: Teachers can view a list of all students, search and filter them by various criteria, and access individual student details with comprehensive information.

**Acceptance Scenarios**:

1. **Given** a teacher accesses the student management page, **When** they view the student list, **Then** they see student cards with avatars, names, progress bars, and quick stats in a grid layout
2. **Given** a teacher is on the student management page, **When** they switch to table view, **Then** they see a sortable table with columns for Name, Class, Progress, Exercises Done, Status, and View button
3. **Given** a teacher searches for a student, **When** they enter search terms, **Then** the student list filters to show only matching students
4. **Given** a teacher clicks on a student card or view button, **When** they navigate to the student detail page, **Then** they see comprehensive student information including profile, stats, progress charts, and activity timeline

---

### User Story 3 - Student Detail View (Priority: P2)

As a teacher, I want to view detailed information about individual students including their progress, topic mastery, and activity history so that I can understand their learning patterns and provide targeted assistance.

**Why this priority**: Understanding individual student performance is crucial for effective teaching and intervention strategies.

**Independent Test**: Teachers can access detailed views of any student to see their complete learning profile, progress trends, and topic mastery levels.

**Acceptance Scenarios**:

1. **Given** a teacher is on a student detail page, **When** they view the student profile, **Then** they see the student's avatar, name, class, join date, and quick action buttons
2. **Given** a teacher is on a student detail page, **When** they view the progress charts, **Then** they see learning progress over time and horizontal bars showing topic mastery with color coding
3. **Given** a teacher is on a student detail page, **When** they navigate between tabs, **Then** they can switch between Overview, Progress, Activity, and Exercises views with proper tab navigation

---

### User Story 4 - Analytics Dashboard (Priority: P2)

As a teacher, I want to view comprehensive analytics about class performance, topic mastery, student engagement, and struggle points so that I can make data-driven decisions about curriculum and instruction.

**Why this priority**: Analytics provide insights that help teachers improve their teaching effectiveness and identify systemic issues across classes.

**Independent Test**: Teachers can access detailed analytics showing class performance trends, topic mastery levels, student engagement patterns, and areas where students struggle most.

**Acceptance Scenarios**:

1. **Given** a teacher accesses the analytics page, **When** they view the completion rate chart, **Then** they see an area chart showing multiple classes' completion rates over time with different colors
2. **Given** a teacher is on the analytics page, **When** they view topic mastery, **Then** they see horizontal bars showing mastery percentages for all curriculum topics sorted by level
3. **Given** a teacher is on the analytics page, **When** they view the engagement heatmap, **Then** they see a calendar-style grid showing student activity intensity by date
4. **Given** a teacher is on the analytics page, **When** they view struggle points, **Then** they see a sortable table showing topics with the most student struggles and intervention options

---

### User Story 5 - Struggle Alerts (Priority: P1)

As a teacher, I want to receive alerts about students who are struggling with specific topics so that I can intervene promptly and prevent further learning difficulties.

**Why this priority**: Early identification of student struggles is critical for preventing academic failure and providing timely support.

**Independent Test**: Teachers receive clear alerts about struggling students with priority levels, can filter by topic or priority, and can take immediate action to help students.

**Acceptance Scenarios**:

1. **Given** a student is struggling with a topic, **When** the system detects repeated failures, **Then** a high-priority alert appears in the teacher's struggle alerts dashboard
2. **Given** a teacher is on the struggle alerts page, **When** they filter by topic or priority, **Then** the alert list updates to show only relevant alerts
3. **Given** a teacher sees a struggle alert, **When** they click "Send Message" or "View Chat", **Then** they can communicate with the student or view their interaction history
4. **Given** a teacher resolves a student's struggle, **When** they mark the alert as resolved, **Then** the alert moves to the resolved section and the active alert count decreases

---

### User Story 6 - Exercise Creation (Priority: P2)

As a teacher, I want to create coding exercises with templates, test cases, and difficulty levels so that I can customize the learning experience for my students.

**Why this priority**: Custom exercises allow teachers to tailor the curriculum to their specific students' needs and learning objectives.

**Independent Test**: Teachers can create new exercises with titles, descriptions, code templates, and test cases through a multi-step form process.

**Acceptance Scenarios**:

1. **Given** a teacher wants to create an exercise, **When** they access the exercise creator, **Then** they see a multi-step form with fields for basic info, code template, and test cases
2. **Given** a teacher is creating an exercise, **When** they enter basic information, **Then** they can specify title, description, topic, difficulty, and estimated time
3. **Given** a teacher is creating an exercise, **When** they add test cases, **Then** they can define inputs, expected outputs, and visibility settings for each test case
4. **Given** a teacher completes an exercise, **When** they publish it, **Then** the exercise becomes available to students and appears in the exercises list

---

### Edge Cases

- What happens when a teacher tries to access a student who no longer exists?
- How does the system handle teachers with very large numbers of students (>1000)?
- What happens when analytics data is temporarily unavailable?
- How does the system handle teachers trying to create exercises with invalid code or test cases?
- What happens when multiple teachers try to resolve the same struggle alert simultaneously?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a teacher-specific dashboard with overview statistics including total students, average completion, active now, and mastery rate
- **FR-002**: System MUST display class performance charts showing completion rates over time with data for the last 30 days
- **FR-003**: System MUST show recent student activity timelines with appropriate icons for different action types (completion, struggle, questions)
- **FR-004**: System MUST provide a sortable and filterable list of students with both grid and table view options
- **FR-005**: System MUST allow teachers to view detailed student profiles including progress charts, topic mastery, and activity history
- **FR-006**: System MUST provide comprehensive analytics dashboards with charts for class performance, topic mastery, engagement heatmaps, and struggle points
- **FR-007**: System MUST display struggle alerts with priority indicators, student names, topics, and actionable buttons
- **FR-008**: System MUST provide a multi-step exercise creation form with fields for title, description, topic, difficulty, code template, and test cases
- **FR-009**: System MUST implement a collapsible sidebar with 8 menu items (Overview, Students, Classes, Analytics, Struggles, Exercises, Topics, Settings)
- **FR-010**: System MUST include a navigation navbar with search, notifications, theme toggle, and user menu
- **FR-011**: System MUST provide working breadcrumbs showing the navigation path on all pages
- **FR-012**: System MUST implement responsive design that works on mobile, tablet, and desktop devices
- **FR-013**: System MUST include real-time updates for struggle alerts with polling or WebSocket connections
- **FR-014**: System MUST provide export functionality for reports and data in CSV/PDF formats
- **FR-015**: System MUST implement proper authentication and authorization to ensure only teachers can access teacher features

### Key Entities *(include if feature involves data)*

- **Teacher**: Represents a teacher user with authentication credentials, associated classes, and permissions to access teacher-specific features
- **Student**: Represents a student with profile information, progress data, activity history, and performance metrics
- **Class**: Represents a group of students taught by a teacher with enrollment information and collective performance metrics
- **Exercise**: Represents a coding exercise with title, description, code template, test cases, difficulty level, and assignment information
- **StruggleAlert**: Represents a notification about a student struggling with a particular topic with priority levels and resolution status
- **AnalyticsData**: Represents aggregated performance and engagement data used for reporting and visualization

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Teachers can navigate between all dashboard pages (overview, students, analytics, struggles, exercises) within 2 clicks from the sidebar
- **SC-002**: All charts display data accurately with proper tooltips, legends, and responsive behavior across different screen sizes
- **SC-003**: Student management page loads and displays all students with search and filter functionality working within 3 seconds
- **SC-004**: Teachers can create a new exercise with title, description, code template, and 3 test cases in under 5 minutes
- **SC-005**: Struggle alerts appear within 30 seconds of a student encountering difficulties and can be resolved with a single click
- **SC-006**: All navigation links and buttons work correctly without broken links or inaccessible pages
- **SC-007**: The dashboard UI follows the specified color scheme and professional design standards with smooth animations
- **SC-008**: Mobile responsiveness works properly with collapsible sidebar and readable content on screens smaller than 768px
- **SC-009**: Teachers can access student details and view comprehensive progress information within 2 seconds of clicking a student
- **SC-010**: All forms have proper validation and provide clear feedback to users when submitted incorrectly

## Outcome

- ✅ Impact: Created comprehensive specification for teacher dashboard with 6 user stories, 15 functional requirements, and 10 success criteria
- 🧪 Tests: Specification includes detailed acceptance scenarios for each user story
- 📁 Files: Created spec.md and requirements checklist in specs/1-teacher-dashboard/
- 🔁 Next prompts: Ready for planning phase (/sp.plan)
- 🧠 Reflection: Specification covers all required pages and components from the original request with clear, testable requirements

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable):
- Next experiment (smallest change to try):
