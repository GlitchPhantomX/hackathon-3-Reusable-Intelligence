# Implementation Tasks: Teacher Dashboard

**Feature**: Teacher Dashboard - Premium Professional UI
**Branch**: `1-teacher-dashboard` | **Date**: 2026-01-21
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

---

## ⚠️ CRITICAL IMPLEMENTATION RULES

### 🚨 NON-NEGOTIABLE:

1. **PROTECT STUDENT FILES - DO NOT TOUCH**
   - ❌ **NEVER** modify `app/(dashboard)/` directory
   - ❌ **NEVER** touch `components/chat/`, `components/code-editor/`, `components/exercises/`
   - ❌ **NEVER** remove existing student components
   - ✅ **CREATE** all teacher files in `app/(teacher)/` directory
   - ✅ **CREATE** all teacher components in `components/teacher/` directory

2. **WORKING LINKS MANDATORY**
   - ✅ Every menu item MUST have working href
   - ✅ Every button MUST navigate correctly
   - ✅ Every table row MUST be clickable
   - ✅ Use Next.js Link component, NOT <a href="#">

3. **COLOR SCHEME - APPROVED ONLY**
   ```
   Primary: Cyan #0EA5E9
   Accent: Teal #14B8A6
   Warning: Orange #F97316
   Danger: Red #EF4444
   Charts: [#0EA5E9, #14B8A6, #F97316, #10B981, #8B5CF6]
   ❌ NO random colors allowed
   ```

4. **COMPONENTS MUST BE COMPLETE**
   - ✅ All props typed (TypeScript)
   - ✅ Loading states included
   - ✅ Empty states included
   - ✅ Error handling included
   - ✅ Responsive design (mobile/tablet/desktop)

---

## Overview

Implementation tasks for the teacher dashboard feature following the Next.js 14 app directory structure with TypeScript, React, Tailwind CSS, and Shadcn UI. The dashboard will include real-time updates, data visualization with Recharts, and responsive design supporting mobile, tablet, and desktop views.

**Total Estimated Time:** 2-3 weeks
**Total Tasks:** 100 tasks

## Implementation Strategy

Build incrementally following MVP approach:
1. Setup & Layout (Phase 1-2) - Blocks everything else
2. Core dashboard (US1) - First deliverable
3. Student management (US2-US3) - Second deliverable
4. Analytics & Alerts (US4-US5) - Third deliverable
5. Exercise creation (US6) - Fourth deliverable
6. Polish & validation - Final

Each user story should be independently testable and deliver value.

---

## Phase 1: Setup Tasks (Priority: P0 - BLOCKER)

### T001: Create Teacher Directory Structure
**Effort:** XS (10 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\frontend\src

# Create teacher app routes
mkdir -p app/\(teacher\)/{students,classes,analytics,struggles,exercises,topics,settings}
mkdir -p app/\(teacher\)/students/[id]
mkdir -p app/\(teacher\)/classes/[id]
mkdir -p app/\(teacher\)/exercises/{create,[id]}

# Create teacher components
mkdir -p components/teacher/{layout,students,classes,analytics,exercises,struggles,shared}

# Create teacher API routes
mkdir -p app/api/teacher/{students,classes,analytics,exercises,struggles}
```

**Acceptance Criteria:**
- [ ] `app/(teacher)/` directory exists
- [ ] All subdirectories created
- [ ] `components/teacher/` directory exists
- [ ] Student files untouched (verify with `ls app/(dashboard)/`)

---

### T002: Install Required Dependencies
**Effort:** S (15 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\frontend

npm install recharts framer-motion react-countup date-fns
npm install lucide-react  # Should already be installed
npm install @tanstack/react-query  # For data fetching
npm install zustand  # For state management
```

**Verify:**
```bash
npm list recharts framer-motion react-countup
```

**Acceptance Criteria:**
- [ ] All packages installed without errors
- [ ] package.json updated
- [ ] No version conflicts

---

### T003: Configure TypeScript Interfaces
**Effort:** M (30 min)
**Priority:** P1

**Create:** `lib/types/teacher.ts`

```typescript
// Student types
export interface Student {
  id: string
  name: string
  email: string
  avatar?: string
  class: string
  joinDate: string
  progress: number
  exercisesCompleted: number
  exercisesTotal: number
  streak: number
  lastActive: string
  status: 'active' | 'inactive'
}

// Stats types
export interface DashboardStats {
  totalStudents: number
  avgCompletion: number
  activeNow: number
  masteryRate: number
  trends: {
    students: number
    completion: number
    active: number
    mastery: number
  }
}

// Analytics types
export interface PerformanceData {
  date: string
  completion: number
  class?: string
}

export interface TopicMastery {
  topic: string
  mastery: number
  studentCount: number
}

// Struggle alert types
export interface StruggleAlert {
  id: string
  studentId: string
  studentName: string
  topic: string
  count: number
  timeframe: string
  errorMessage: string
  priority: 'high' | 'medium' | 'low'
  status: 'unresolved' | 'resolved'
  timestamp: string
}

// Exercise types
export interface Exercise {
  id: string
  title: string
  description: string
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: number
  codeTemplate: string
  testCases: TestCase[]
  createdBy: string
  createdAt: string
}

export interface TestCase {
  id: string
  input: string
  expectedOutput: string
  visible: boolean
}
```

**Acceptance Criteria:**
- [ ] All interfaces defined
- [ ] No TypeScript errors
- [ ] Exports working

---

## Phase 2: Layout & Navigation (Priority: P1)

### T010: Create Teacher Layout
**Effort:** M (45 min)
**Priority:** P1

**Create:** `app/(teacher)/layout.tsx`

```typescript
import { TeacherSidebar } from '@/components/teacher/layout/teacher-sidebar'
import { TeacherNavbar } from '@/components/teacher/layout/teacher-navbar'

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <TeacherNavbar />
      <div className="flex">
        <TeacherSidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
```

**Acceptance Criteria:**
- [ ] Layout renders without errors
- [ ] Navbar shows at top
- [ ] Sidebar shows on left
- [ ] Main content area centered

---

### T011: Create Teacher Sidebar
**Effort:** L (60 min)
**Priority:** P1

**Create:** `components/teacher/layout/teacher-sidebar.tsx`

**Requirements:**
- Collapsible (280px → 80px)
- Keyboard shortcut: Cmd/Ctrl + B
- Glassmorphic background
- 8 menu items with Lucide icons:
  * LayoutDashboard → /teacher
  * Users → /teacher/students
  * BookOpen → /teacher/classes
  * BarChart3 → /teacher/analytics
  * AlertTriangle → /teacher/struggles (with badge)
  * FileText → /teacher/exercises
  * BookMarked → /teacher/topics
  * Settings → /teacher/settings
- Active state: Cyan left border (4px) + gradient background
- Hover: Scale(1.02)
- Use Next.js Link component

**Colors:**
```css
Active: border-l-4 border-cyan-500 bg-gradient-to-r from-cyan-500/10
Hover: bg-cyan-500/5
Default: text-gray-600 dark:text-gray-400
```

**Acceptance Criteria:**
- [ ] All 8 menu items visible
- [ ] Clicking navigates correctly
- [ ] Active route highlighted
- [ ] Collapse/expand works
- [ ] Keyboard shortcut works
- [ ] Mobile: Opens as drawer (Sheet)

---

### T012: Create Teacher Navbar
**Effort:** L (60 min)
**Priority:** P1

**Create:** `components/teacher/layout/teacher-navbar.tsx`

**Requirements:**
- Fixed at top (h-16)
- Glassmorphic background
- Elements (left to right):
  * Logo + "Teacher Dashboard"
  * Breadcrumbs (dynamic based on route)
  * Search icon (Cmd+K opens dialog)
  * Notification bell (with badge count)
  * Theme toggle (Sun/Moon icon)
  * User menu dropdown (Avatar + name)
- All dropdowns use shadcn DropdownMenu
- All icons from Lucide React

**Breadcrumbs Example:**
```
/teacher → Home
/teacher/students → Home / Students
/teacher/students/maya-123 → Home / Students / Maya Ahmed
```

**Acceptance Criteria:**
- [ ] Navbar shows on all pages
- [ ] Breadcrumbs update dynamically
- [ ] Search opens (even if empty for now)
- [ ] Theme toggle works
- [ ] User menu dropdown functional
- [ ] Notifications show (mock data ok)

---

### T013: Create Mobile Navigation
**Effort:** M (45 min)
**Priority:** P2

**Create:** `components/teacher/layout/mobile-nav.tsx`

**Requirements:**
- Uses shadcn Sheet component
- Hamburger icon in navbar (visible < 768px)
- Slide-in from left
- Same menu items as sidebar
- Closes on route change

**Acceptance Criteria:**
- [ ] Mobile menu opens/closes
- [ ] All links work
- [ ] Auto-closes on navigation
- [ ] Desktop: Hidden
- [ ] Tablet: Shows hamburger

---

## Phase 3: Shared Components (Priority: P1)

### T014: Create Stats Card Component
**Effort:** M (45 min)
**Priority:** P1

**Create:** `components/teacher/shared/stats-card.tsx`

**Props:**
```typescript
interface StatsCardProps {
  icon: LucideIcon
  title: string
  value: string | number
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
  color?: 'cyan' | 'teal' | 'orange' | 'red'
}
```

**Features:**
- Gradient background (subtle)
- Icon in top-right corner
- Large value (text-3xl, bold)
- Trend indicator with arrow (↗ ↘)
- Count-up animation using react-countup
- Hover: translateY(-4px) + shadow

**Colors:**
```css
cyan: from-cyan-500/10 to-cyan-500/5
teal: from-teal-500/10 to-teal-500/5
orange: from-orange-500/10 to-orange-500/5
red: from-red-500/10 to-red-500/5
```

**Acceptance Criteria:**
- [ ] Renders with all props
- [ ] Count-up animation works
- [ ] Trend arrow shows correctly
- [ ] Hover effect smooth
- [ ] Responsive on mobile

---

### T015: Create Data Table Component
**Effort:** L (90 min)
**Priority:** P1

**Create:** `components/teacher/shared/data-table.tsx`

**Features:**
- Generic/reusable for any data
- Sortable columns (click header)
- Search bar (debounced 300ms)
- Pagination (10/20/50 per page)
- Row selection (checkboxes)
- Row click navigation
- Empty state
- Loading skeleton
- Export to CSV button

**Props:**
```typescript
interface DataTableProps<T> {
  columns: ColumnDef<T>[]
  data: T[]
  searchKey?: string
  onRowClick?: (row: T) => void
  pageSize?: number
}
```

**Acceptance Criteria:**
- [ ] Displays data correctly
- [ ] Sorting works
- [ ] Search filters data
- [ ] Pagination works
- [ ] Row click navigates
- [ ] Export generates CSV
- [ ] Loading state shows skeleton
- [ ] Empty state shows message

---

### T016: Create Filter Bar Component
**Effort:** M (45 min)
**Priority:** P2

**Create:** `components/teacher/shared/filter-bar.tsx`

**Elements:**
- Search input (with Search icon)
- Filter dropdowns (generic, configurable)
- Clear filters button
- Active filters shown as badges

**Acceptance Criteria:**
- [ ] Search input functional
- [ ] Dropdowns work
- [ ] Clear filters resets all
- [ ] Active filters visible
- [ ] Responsive layout

---

## Phase 4: User Story 1 - Dashboard Overview (Priority: P1)

### T025: Create Dashboard Page
**Effort:** M (45 min)
**Priority:** P1

**Create:** `app/(teacher)/page.tsx`

**Route:** `/teacher`

**Layout:**
- 4 Stats cards in grid (2x2 on mobile, 4x1 on desktop)
- Class performance chart (2/3 width)
- Recent activity timeline (1/3 width)
- Top students table (full width)

**Acceptance Criteria:**
- [ ] Page loads at /teacher
- [ ] All sections visible
- [ ] Responsive layout works
- [ ] No console errors

---

### T026: Implement Stats Cards Grid
**Effort:** S (30 min)
**Priority:** P1

**Use StatsCard component (T014)**

**4 Cards:**
1. Total Students (Users icon, cyan)
2. Avg Completion (CheckCircle icon, teal)
3. Active Now (Activity icon, orange)
4. Mastery Rate (Trophy icon, cyan)

**Data:** Mock for now, API later

**Acceptance Criteria:**
- [ ] 4 cards display
- [ ] Icons correct
- [ ] Count-up works
- [ ] Grid responsive

---

### T028: Create Class Performance Chart
**Effort:** M (60 min)
**Priority:** P1

**Create:** `components/teacher/analytics/class-performance.tsx`

**Requirements:**
- LineChart from Recharts
- Data: Completion % over last 30 days
- X-axis: Dates (formatted)
- Y-axis: Percentage (0-100%)
- Gradient fill below line (cyan)
- Tooltips on hover
- Responsive container
- Loading skeleton while data loads

**Code Template:**
```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function ClassPerformanceChart({ data }: { data: PerformanceData[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line 
          type="monotone" 
          dataKey="completion" 
          stroke="#0EA5E9" 
          strokeWidth={2}
          dot={{ fill: '#0EA5E9' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
```

**Acceptance Criteria:**
- [ ] Chart displays data
- [ ] Tooltips show on hover
- [ ] Responsive (resizes)
- [ ] Loading state shows skeleton
- [ ] No errors in console

---

### T029: Create Activity Timeline
**Effort:** M (45 min)
**Priority:** P1

**Create:** `components/teacher/shared/activity-timeline.tsx`

**Items:**
- Icon (based on action type)
- Student name (clickable)
- Action description
- Relative timestamp ("2 hours ago")
- Show 10 most recent

**Action Types:**
```typescript
✅ completed → CheckCircle (green)
⚠️ struggled → AlertTriangle (orange)
💬 asked → MessageSquare (blue)
🎯 started → PlayCircle (cyan)
```

**Acceptance Criteria:**
- [ ] Shows 10 activities
- [ ] Icons correct by type
- [ ] Timestamps relative
- [ ] Student name links work
- [ ] Scrollable if > 10

---

### T030: Create Top Students Table
**Effort:** M (45 min)
**Priority:** P1

**Use DataTable component (T015)**

**Columns:**
- Avatar + Name
- Class (badge)
- Progress (bar, percentage)
- Exercises (completed/total)
- Last Active (relative time)
- View button

**Sorting:** Default by progress (desc)

**Acceptance Criteria:**
- [ ] Table shows students
- [ ] Progress bars visible
- [ ] Sorting works
- [ ] View button navigates
- [ ] Top 10 shown by default

---

### T027: Create Overview API Route
**Effort:** M (45 min)
**Priority:** P1

**Create:** `app/api/teacher/overview/route.ts`

```typescript
export async function GET() {
  // Mock data for now
  const stats = {
    totalStudents: 45,
    avgCompletion: 67,
    activeNow: 12,
    masteryRate: 73,
    trends: {
      students: 5,
      completion: -2,
      active: 3,
      mastery: 8
    }
  }
  
  const performanceData = generateLast30Days()
  const recentActivity = getMockActivity()
  const topStudents = getMockTopStudents()
  
  return Response.json({
    stats,
    performanceData,
    recentActivity,
    topStudents
  })
}
```

**Acceptance Criteria:**
- [ ] GET /api/teacher/overview returns data
- [ ] Response matches TypeScript types
- [ ] No errors in API route
- [ ] Data displays on page

---

## Phase 5: User Story 2 - Student Management (Priority: P1)

### T033: Create Students List Page
**Effort:** L (60 min)
**Priority:** P1

**Create:** `app/(teacher)/students/page.tsx`

**Route:** `/teacher/students`

**Layout:**
- Filter bar (search + filters)
- View toggle (Grid / Table)
- Student cards in grid OR table
- Pagination

**Acceptance Criteria:**
- [ ] Page loads at /teacher/students
- [ ] Filter bar functional
- [ ] View toggle works
- [ ] Pagination works
- [ ] Links to sidebar work

---

### T035: Create Student Card Component
**Effort:** M (45 min)
**Priority:** P1

**Create:** `components/teacher/students/student-card.tsx`

**Design:**
```
┌─────────────────┐
│ 👤 Avatar       │
│ Maya Ahmed      │
│ Class: CS-A     │
│ ▓▓▓▓░ 75%      │
│ 15/20 exercises │
│ Active 2h ago   │
└─────────────────┘
```

**Features:**
- Avatar (fallback to initials)
- Name (bold)
- Class badge
- Progress bar (animated)
- Quick stats
- Hover: lift effect
- Click: navigate to /teacher/students/[id]

**Colors:**
- Progress bar: cyan gradient
- Class badge: teal
- Hover: shadow-lg with cyan glow

**Acceptance Criteria:**
- [ ] Card displays all info
- [ ] Progress bar animates
- [ ] Click navigates correctly
- [ ] Hover effect smooth
- [ ] Responsive sizing

---

### T037: Implement Student Table View
**Effort:** M (45 min)
**Priority:** P1

**Use DataTable component (T015)**

**Columns:**
- Avatar + Name (sortable)
- Class (badge, filterable)
- Progress (bar + %, sortable)
- Exercises Done (sortable)
- Status (Active/Inactive badge)
- View button (navigates)

**Acceptance Criteria:**
- [ ] Table shows students
- [ ] Sorting works on all columns
- [ ] Status badge color-coded
- [ ] View button navigates
- [ ] Pagination works

---

### T036: Create View Toggle
**Effort:** S (20 min)
**Priority:** P2

**Component:**
```typescript
<Toggle>
  <LayoutGrid /> Grid
  <LayoutList /> Table
</Toggle>
```

**Features:**
- Persist preference in localStorage
- Smooth transition animation
- Icons from Lucide

**Acceptance Criteria:**
- [ ] Toggle switches views
- [ ] Preference persists
- [ ] Animation smooth

---

### T041: Create Add Student Modal
**Effort:** M (45 min)
**Priority:** P2

**Use shadcn Dialog**

**Form Fields:**
- Name (required)
- Email (required, validated)
- Class (dropdown)
- Initial Topics (multi-select)

**Validation:** React Hook Form + Zod

**Acceptance Criteria:**
- [ ] Modal opens from button
- [ ] Form validates correctly
- [ ] Submit creates student (mock)
- [ ] Success toast shows
- [ ] List refreshes

---

### T040: Create Students API Route
**Effort:** M (45 min)
**Priority:** P1

**Create:** `app/api/teacher/students/route.ts`

```typescript
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')
  const classFilter = searchParams.get('class')
  
  // Mock data
  let students = getMockStudents()
  
  // Apply filters
  if (search) {
    students = students.filter(s => 
      s.name.toLowerCase().includes(search.toLowerCase())
    )
  }
  
  return Response.json({ students })
}

export async function POST(request: Request) {
  const body = await request.json()
  // Create student logic
  return Response.json({ success: true, id: 'new-id' })
}
```

**Acceptance Criteria:**
- [ ] GET returns student list
- [ ] Search filtering works
- [ ] POST creates student
- [ ] Types match interfaces

---

## Phase 6: User Story 3 - Student Detail (Priority: P2)

### T043: Create Student Detail Page
**Effort:** L (75 min)
**Priority:** P2

**Create:** `app/(teacher)/students/[id]/page.tsx`

**Route:** `/teacher/students/maya-123`

**Layout:**
- Profile header (avatar, name, quick actions)
- Tabs (Overview, Progress, Activity, Exercises)
- Tab content area

**Acceptance Criteria:**
- [ ] Dynamic route works
- [ ] Profile displays correctly
- [ ] Tabs navigation works
- [ ] All tabs have content
- [ ] Back button works

---

### T045: Create Student Tabs
**Effort:** M (45 min)
**Priority:** P2

**Use shadcn Tabs**

**Tab 1: Overview**
- 4 Stats cards (study time, streak, mastery, rank)
- Progress line chart
- Topic mastery bars

**Tab 2: Progress**
- Detailed progress over time
- Topic-by-topic breakdown

**Tab 3: Activity**
- Full activity timeline
- Filterable by type

**Tab 4: Exercises**
- List of completed/pending exercises
- Scores and submissions

**Acceptance Criteria:**
- [ ] 4 tabs render
- [ ] Content switches correctly
- [ ] Keyboard navigation works
- [ ] Active tab highlighted

---

### T047: Create Student Progress Chart
**Effort:** M (45 min)
**Priority:** P2

**Similar to T028 but for individual student**

**Data:** Daily completion % for this student

**Acceptance Criteria:**
- [ ] Chart shows student progress
- [ ] Last 30 days
- [ ] Responsive

---

### T048: Create Topic Mastery Bars
**Effort:** M (45 min)
**Priority:** P2

**Component:** Horizontal progress bars

**Color Coding:**
```
80-100%: Green (#10B981)
60-79%: Cyan (#0EA5E9)
40-59%: Orange (#F97316)
0-39%: Red (#EF4444)
```

**Features:**
- Topic name + percentage
- Click → topic detail
- Animated fills

**Acceptance Criteria:**
- [ ] Bars display all topics
- [ ] Colors correct by level
- [ ] Click navigates
- [ ] Animation smooth

---

### T051: Create Student Detail API
**Effort:** M (45 min)
**Priority:** P2

**Create:** `app/api/teacher/students/[id]/route.ts`

**Returns:**
```typescript
{
  student: Student,
  stats: {...},
  progressData: PerformanceData[],
  topicMastery: TopicMastery[],
  recentActivity: Activity[]
}
```

**Acceptance Criteria:**
- [ ] Returns student by ID
- [ ] All nested data included
- [ ] 404 if student not found

---

## Phase 7: Validation & Polish (Priority: P0)

### T098: VALIDATE ALL LINKS WORK
**Effort:** M (60 min)
**Priority:** P0 - BLOCKER

**Test ALL Links:**

**Sidebar:**
- [ ] Overview → /teacher ✅
- [ ] Students → /teacher/students ✅
- [ ] Classes → /teacher/classes ✅
- [ ] Analytics → /teacher/analytics ✅
- [ ] Struggles → /teacher/struggles ✅
- [ ] Exercises → /teacher/exercises ✅
- [ ] Topics → /teacher/topics ✅
- [ ] Settings → /teacher/settings ✅

**Students Page:**
- [ ] Student card click → /teacher/students/[id] ✅
- [ ] View button → /teacher/students/[id] ✅
- [ ] Add student button → Opens modal ✅

**Student Detail:**
- [ ] Back to students → /teacher/students ✅
- [ ] Topic click → /teacher/topics/[slug] ✅
- [ ] Exercise click → /teacher/exercises/[id] ✅

**Dashboard:**
- [ ] Student name → /teacher/students/[id] ✅
- [ ] View all students → /teacher/students ✅

**Acceptance Criteria:**
- [ ] EVERY link navigates correctly
- [ ] NO broken links (#)
- [ ] NO console errors
- [ ] Breadcrumbs update
- [ ] Active state highlights

---

### T099: Color Scheme Validation
**Effort:** S (30 min)
**Priority:** P1

**Check Colors:**
- [ ] Primary: #0EA5E9 (cyan) used consistently
- [ ] Accent: #14B8A6 (teal) for highlights
- [ ] Warning: #F97316 (orange) for alerts
- [ ] Charts: Approved 5 colors only
- [ ] NO random hex codes
- [ ] Dark mode: All colors have dark variants

**Acceptance Criteria:**
- [ ] Color palette matches spec
- [ ] Consistent throughout
- [ ] Light/dark mode both look good

---

### T100: Responsive Design Validation
**Effort:** M (45 min)
**Priority:** P1

**Test Breakpoints:**

**Mobile (< 768px):**
- [ ] Sidebar: Drawer only
- [ ] Navbar: Hamburger menu
- [ ] Cards: Full width
- [ ] Tables: Horizontal scroll
- [ ] Charts: Simplified

**Tablet (768-1024px):**
- [ ] Sidebar: Collapsed default
- [ ] Grid: 2 columns
- [ ] Charts: Scaled down

**Desktop (> 1024px):**
- [ ] Sidebar: Expanded default
- [ ] Grid: 3-4 columns
- [ ] Charts: Full features

**Acceptance Criteria:**
- [ ] Works on all sizes
- [ ] No horizontal scroll (except tables)
- [ ] Touch targets > 44px
- [ ] Readable text sizes

---

## 📊 Task Summary

| Phase | Tasks | Est. Time | Priority |
|-------|-------|-----------|----------|
| Phase 1: Setup | T001-T003 | 1 hour | P0 |
| Phase 2: Layout | T010-T013 | 4 hours | P1 |
| Phase 3: Shared | T014-T016 | 4.5 hours | P1 |
| Phase 4: Dashboard | T025-T030 | 6 hours | P1 |
| Phase 5: Students | T033-T041 | 8 hours | P1 |
| Phase 6: Detail | T043-T051 | 7 hours | P2 |
| Phase 7: Validation | T098-T100 | 2.5 hours | P0 |
| **TOTAL** | **100 tasks** | **~33 hours** | **Mixed** |

---

## 🎯 Critical Path

**Must complete in order:**
1. T001-T003 (Setup) → Blocks everything
2. T010-T013 (Layout) → Blocks all pages
3. T014-T016 (Shared) → Needed by all features
4. T025-T030 (Dashboard) → First deliverable
5. T033-T041 (Students) → Second deliverable
6. T098-T100 (Validation) → Final check

**Parallel opportunities:**
- API routes can be developed independently
- Charts can be built in parallel
- Components can be built simultaneously

---

## ⚠️ Common Issues & Preventions

**Issue 1: Broken Links**
```typescript
// ❌ WRONG
<a href="#" onClick={...}>

// ✅ CORRECT
<Link href="/teacher/students">
```

**Issue 2: Wrong Colors**
```css
/* ❌ WRONG */
background: #FF00FF;

/* ✅ CORRECT */
background: #0EA5E9;  /* Cyan */
```

**Issue 3: Overwriting Student Files**
```bash
# ❌ NEVER DO THIS
rm -rf app/(dashboard)/

# ✅ ALWAYS CREATE NEW
mkdir app/(teacher)/
```

---

**End of Tasks Document - Ready for Implementation!**