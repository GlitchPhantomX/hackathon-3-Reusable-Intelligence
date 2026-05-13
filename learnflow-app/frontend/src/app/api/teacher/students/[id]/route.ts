import { NextRequest } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params

  // Mock data for now
  const student = {
    id,
    name: 'Maya Ahmed',
    email: 'maya@example.com',
    avatar: '',
    class: 'CS-A',
    joinDate: '2024-01-15',
    progress: 75,
    exercisesCompleted: 15,
    exercisesTotal: 20,
    streak: 7,
    lastActive: '2024-02-10T14:30:00Z',
    status: 'active'
  }

  // Mock additional data
  const stats = {
    studyTime: 42,
    streak: student.streak,
    masteryRate: 78,
    rank: 3
  }

  const progressData = [
    { date: '2024-01-01', completion: 20 },
    { date: '2024-01-08', completion: 35 },
    { date: '2024-01-15', completion: 45 },
    { date: '2024-01-22', completion: 55 },
    { date: '2024-01-29', completion: 65 },
    { date: '2024-02-05', completion: 70 },
    { date: '2024-02-10', completion: 75 },
  ]

  const topicMastery = [
    { topic: 'JavaScript Fundamentals', mastery: 85 },
    { topic: 'React Basics', mastery: 70 },
    { topic: 'TypeScript', mastery: 60 },
    { topic: 'APIs', mastery: 80 },
    { topic: 'Testing', mastery: 55 },
  ]

  const recentActivity = [
    { id: '1', type: 'completed', studentName: 'Maya Ahmed', description: 'completed exercise on JavaScript fundamentals', timestamp: '2024-02-10T14:30:00Z' },
    { id: '2', type: 'struggled', studentName: 'Maya Ahmed', description: 'had trouble with async/await concept', timestamp: '2024-02-09T16:45:00Z' },
    { id: '3', type: 'started', studentName: 'Maya Ahmed', description: 'started exercise on React hooks', timestamp: '2024-02-08T11:20:00Z' },
    { id: '4', type: 'completed', studentName: 'Maya Ahmed', description: 'completed module on TypeScript', timestamp: '2024-02-07T09:15:00Z' },
  ]

  return Response.json({
    student,
    stats,
    progressData,
    topicMastery,
    recentActivity
  })
}