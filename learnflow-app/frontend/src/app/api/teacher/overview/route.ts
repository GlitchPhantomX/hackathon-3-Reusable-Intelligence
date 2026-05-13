import { NextRequest } from 'next/server'

// Mock data for the teacher dashboard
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
  { id: 1, student: 'Maya Ahmed', action: 'Completed FizzBuzz exercise', timestamp: '2 hours ago', type: 'success' as const },
  { id: 2, student: 'Ahmed Khan', action: 'Struggled with Functions', timestamp: '5 hours ago', type: 'warning' as const },
  { id: 3, student: 'Sara Ali', action: 'Asked about Loops', timestamp: '1 day ago', type: 'info' as const },
  { id: 4, student: 'Ali Hassan', action: 'Started Variables topic', timestamp: '1 day ago', type: 'info' as const },
  { id: 5, student: 'Fatima Noor', action: 'Achieved 10-day streak', timestamp: '2 days ago', type: 'success' as const },
]

const mockTopStudents = [
  { id: '1', name: 'Maya Ahmed', class: 'CS-A', progress: 85, exercisesCompleted: 17, exercisesTotal: 20, lastActive: '2026-01-21' },
  { id: '2', name: 'Ahmed Khan', class: 'CS-A', progress: 78, exercisesCompleted: 15, exercisesTotal: 20, lastActive: '2026-01-21' },
  { id: '3', name: 'Sara Ali', class: 'CS-B', progress: 92, exercisesCompleted: 18, exercisesTotal: 20, lastActive: '2026-01-20' },
  { id: '4', name: 'Ali Hassan', class: 'CS-A', progress: 65, exercisesCompleted: 13, exercisesTotal: 20, lastActive: '2026-01-21' },
  { id: '5', name: 'Fatima Noor', class: 'CS-B', progress: 88, exercisesCompleted: 17, exercisesTotal: 20, lastActive: '2026-01-20' },
]

export async function GET(request: NextRequest) {
  // In a real app, this would fetch from a database
  // For now, we're returning mock data

  return Response.json({
    stats: mockStats,
    performanceData: mockPerformanceData,
    recentActivity: mockRecentActivity,
    topStudents: mockTopStudents
  })
}