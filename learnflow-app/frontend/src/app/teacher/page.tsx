'use client'

import { Suspense } from 'react'
import { StatsCard } from '@/app/components/teacher/shared/stats-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Skeleton } from '@/app/components/ui/skeleton'
import { Users, CheckCircle2, Activity, Trophy } from 'lucide-react'
import { DataTable } from '@/app/components/teacher/shared/data-table'
import { ActivityTimeline } from '@/app/components/teacher/shared/activity-timeline'
import { ClassPerformanceChart } from '@/app/components/teacher/analytics/class-performance'
import { TopicMasteryChart } from '@/app/components/teacher/analytics/topic-mastery'
import { EngagementHeatmap } from '@/app/components/teacher/analytics/engagement-chart'
import { StruggleTable } from '@/app/components/teacher/analytics/struggle-table'
import { PieChartComponent } from '@/app/components/teacher/shared/pie-chart'

// Define Student type
interface Student {
  id: string
  name: string
  email: string
  class: string
  joinDate: string
  progress: number
  exercisesCompleted: number
  exercisesTotal: number
  streak: number
  lastActive: string
  status: 'active' | 'inactive'
}

// Define additional types
interface TopicMastery {
  topic: string
  mastery: number
}

interface EngagementData {
  date: string
  studentsActive: number
}

interface StrugglePoint {
  id: string
  topic: string
  studentCount: number
  interventionNeeded: boolean
  lastOccurred: string
}

interface PieChartData {
  name: string
  value: number
  color: string
}

// Define the columns for the top students table
// Define the columns for the top students table
const topStudentsColumns = [
  {
    id: 'name', // ⭐ YEH ADD KIYA
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }: { row: { original: Student } }) => (
      <div className="flex items-center space-x-3">
        <div className="bg-cyan-500 rounded-full w-8 h-8 flex items-center justify-center text-white text-sm font-medium">
          {row.original.name.charAt(0)}
        </div>
        <span className="font-medium">{row.original.name}</span>
      </div>
    ),
  },
  {
    id: 'class', // ⭐ YEH ADD KIYA
    accessorKey: 'class',
    header: 'Class',
    cell: ({ row }: { row: { original: Student } }) => (
      <span className="inline-flex items-center rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs font-medium text-cyan-800">
        {row.original.class}
      </span>
    ),
  },
  {
    id: 'progress', // ⭐ YEH ADD KIYA
    accessorKey: 'progress',
    header: 'Progress',
    cell: ({ row }: { row: { original: Student } }) => {
      const progress = Math.round(row.original.progress)
      return (
        <div className="flex items-center">
          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
            <div
              className="bg-cyan-600 h-2 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-sm">{progress}%</span>
        </div>
      )
    },
  },
  {
    id: 'exercisesCompleted', // ⭐ YEH ADD KIYA
    accessorKey: 'exercisesCompleted',
    header: 'Ex. Done',
    cell: ({ row }: { row: { original: Student } }) => (
      <span>{row.original.exercisesCompleted}/{row.original.exercisesTotal}</span>
    ),
  },
  {
    id: 'lastActive', // ⭐ YEH ADD KIYA
    accessorKey: 'lastActive',
    header: 'Last Active',
    cell: ({ row }: { row: { original: Student } }) => (
      <span className="text-sm text-gray-500">{row.original.lastActive}</span>
    ),
  },
  {
    id: 'view', // YEH PEHLE SE THA - THEEK HAI
    header: '',
    cell: ({ row }: { row: { original: Student } }) => (
      <button className="text-cyan-600 hover:text-cyan-800 text-sm font-medium">View</button>
    ),
  },
]

// Mock data for the dashboard
const mockStats = {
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

const mockPerformanceData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  completion: Math.floor(Math.random() * 40) + 50, // Random completion between 50-90%
}))

const mockRecentActivity = [
  { id: 1, student: 'Maya Ahmed', action: 'Completed FizzBuzz exercise', timestamp: '2 hours ago', type: 'success' },
  { id: 2, student: 'Ahmed Khan', action: 'Struggled with Functions', timestamp: '5 hours ago', type: 'warning' },
  { id: 3, student: 'Sara Ali', action: 'Asked about Loops', timestamp: '1 day ago', type: 'info' },
  { id: 4, student: 'Ali Hassan', action: 'Started Variables topic', timestamp: '1 day ago', type: 'info' },
  { id: 5, student: 'Fatima Noor', action: 'Achieved 10-day streak', timestamp: '2 days ago', type: 'success' },
]

const mockTopStudents: Student[] = [
  { id: '1', name: 'Maya Ahmed', email: 'maya@example.com', class: 'CS-A', joinDate: '2026-01-01', progress: 85, exercisesCompleted: 17, exercisesTotal: 20, streak: 12, lastActive: '2026-01-21', status: 'active' },
  { id: '2', name: 'Ahmed Khan', email: 'ahmed@example.com', class: 'CS-A', joinDate: '2026-01-01', progress: 78, exercisesCompleted: 15, exercisesTotal: 20, streak: 8, lastActive: '2026-01-21', status: 'active' },
  { id: '3', name: 'Sara Ali', email: 'sara@example.com', class: 'CS-B', joinDate: '2026-01-01', progress: 92, exercisesCompleted: 18, exercisesTotal: 20, streak: 15, lastActive: '2026-01-20', status: 'active' },
  { id: '4', name: 'Ali Hassan', email: 'ali@example.com', class: 'CS-A', joinDate: '2026-01-01', progress: 65, exercisesCompleted: 13, exercisesTotal: 20, streak: 5, lastActive: '2026-01-21', status: 'active' },
  { id: '5', name: 'Fatima Noor', email: 'fatima@example.com', class: 'CS-B', joinDate: '2026-01-01', progress: 88, exercisesCompleted: 17, exercisesTotal: 20, streak: 10, lastActive: '2026-01-20', status: 'active' },
]

export default function TeacherDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your students.</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Suspense fallback={<Skeleton className="h-32 w-full" />}>
          <StatsCard
            icon={Users}
            title="Total Students"
            value={mockStats.totalStudents.toString()}
            trend={{ value: mockStats.trends.students, direction: 'up' }}
            color="cyan"
          />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-32 w-full" />}>
          <StatsCard
            icon={CheckCircle2}
            title="Avg Completion"
            value={`${mockStats.avgCompletion}%`}
            trend={{ value: mockStats.trends.completion, direction: 'down' }}
            color="teal"
          />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-32 w-full" />}>
          <StatsCard
            icon={Activity}
            title="Active Now"
            value={mockStats.activeNow.toString()}
            trend={{ value: mockStats.trends.active, direction: 'up' }}
            color="orange"
          />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-32 w-full" />}>
          <StatsCard
            icon={Trophy}
            title="Mastery Rate"
            value={`${mockStats.masteryRate}%`}
            trend={{ value: mockStats.trends.mastery, direction: 'up' }}
            color="cyan"
          />
        </Suspense>
      </div>

      {/* Charts and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Performance Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Class Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <ClassPerformanceChart
                  data={mockPerformanceData}
                  title="Class Performance Over Time"
                />
              </Suspense>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <ActivityTimeline activities={mockRecentActivity} />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Topic Mastery and Engagement Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topic Mastery */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Topic Mastery</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <TopicMasteryChart
                  data={[
                    { topic: 'Variables', mastery: 80 },
                    { topic: 'Loops', mastery: 65 },
                    { topic: 'Functions', mastery: 45 },
                    { topic: 'Arrays', mastery: 70 },
                    { topic: 'Conditionals', mastery: 75 },
                  ]}
                  title="Topic Mastery Levels"
                />
              </Suspense>
            </CardContent>
          </Card>
        </div>

        {/* Engagement Heatmap */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Engagement Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <EngagementHeatmap
                  data={[
                    { date: '2026-01-01', studentsActive: 25 },
                    { date: '2026-01-02', studentsActive: 30 },
                    { date: '2026-01-03', studentsActive: 15 },
                    { date: '2026-01-04', studentsActive: 40 },
                    { date: '2026-01-05', studentsActive: 35 },
                  ]}
                  title="Student Engagement Calendar"
                />
              </Suspense>
            </CardContent>
          </Card>
        </div>

        {/* Struggle Points */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Struggle Points</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<Skeleton className="h-80 w-full" />}>
                <StruggleTable
                  data={[
                    { id: '1', topic: 'Functions', studentCount: 12, interventionNeeded: true, lastOccurred: '2026-01-20' },
                    { id: '2', topic: 'Loops', studentCount: 8, interventionNeeded: true, lastOccurred: '2026-01-19' },
                    { id: '3', topic: 'Variables', studentCount: 5, interventionNeeded: false, lastOccurred: '2026-01-18' },
                  ]}
                  title="Topics with Most Struggles"
                />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Distribution Chart */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Student Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-80 w-full" />}>
              <PieChartComponent
                data={[
                  { name: 'Beginner', value: 30, color: '#f97316' }, // orange
                  { name: 'Intermediate', value: 50, color: '#0ea5e9' }, // cyan
                  { name: 'Advanced', value: 20, color: '#14b8a6' }, // teal
                ]}
                title="Student Level Distribution"
              />
            </Suspense>
          </CardContent>
        </Card>
      </div>

      {/* Top Students Table */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Students</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-96 w-full" />}>
              <DataTable
                columns={topStudentsColumns}
                data={mockTopStudents}
                searchKey="name"
                showExport={true}
                exportFileName="top-students.csv"
              />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}