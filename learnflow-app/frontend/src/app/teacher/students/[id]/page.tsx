import { notFound } from 'next/navigation'
import { Button } from '@/app/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar'
import { Badge } from '@/app/components/ui/badge'
import { Progress } from '@/app/components/ui/progress'
import { StudentProgressChart } from '@/app/components/teacher/students/student-progress-chart'
import { TopicMasteryBars } from '@/app/components/teacher/students/topic-mastery-bars'
import { ActivityTimeline } from '@/app/components/teacher/shared/activity-timeline'
import { Student } from '@/lib/types/teacher'
import Link from 'next/link'
import { ArrowLeft, Target, Flame, Trophy, Calendar } from 'lucide-react'

interface StudentDetailData {
  student: Student
  stats: {
    studyTime: number
    streak: number
    masteryRate: number
    rank: number
  }
  progressData: Array<{ date: string; completion: number }>
  topicMastery: Array<{ topic: string; mastery: number }>
  recentActivity: Array<{
    id: string
    type: 'completed' | 'struggled' | 'asked' | 'started'
    studentName: string
    description: string
    timestamp: string
  }>
}

async function getStudentDetail(studentId: string): Promise<StudentDetailData> {
  const res = await fetch(`/api/teacher/students/${studentId}`, {
    cache: 'no-store', // Disable caching for live data
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch student data: ${res.status}`)
  }

  return res.json()
}

export default async function StudentDetailPage({
  params
}: {
  params: { id: string }
}) {
  const { id: studentId } = params

  let studentData: StudentDetailData
  try {
    studentData = await getStudentDetail(studentId)
  } catch (error) {
    console.error('Error fetching student data:', error)
    notFound() // This will show the not-found page
  }

  const { student, stats, progressData, topicMastery, recentActivity } = studentData

  const initials = student.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/teacher/students">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Students
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback className="bg-cyan-500/10 text-cyan-600 text-xl">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{student.name}</h1>
            <p className="text-muted-foreground">{student.email}</p>
            <div className="flex items-center mt-2 space-x-4">
              <Badge variant="secondary" className="bg-teal-500/10 text-teal-700 dark:text-teal-300">
                {student.class}
              </Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                Joined {new Date(student.joinDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-cyan-500/10 p-4 rounded-lg">
              <div className="flex items-center">
                <Target className="h-5 w-5 text-cyan-600 mr-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Study Time</p>
                  <p className="text-lg font-semibold">{stats.studyTime} hrs</p>
                </div>
              </div>
            </div>
            <div className="bg-teal-500/10 p-4 rounded-lg">
              <div className="flex items-center">
                <Flame className="h-5 w-5 text-teal-600 mr-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-lg font-semibold">{stats.streak} days</p>
                </div>
              </div>
            </div>
            <div className="bg-orange-500/10 p-4 rounded-lg">
              <div className="flex items-center">
                <Trophy className="h-5 w-5 text-orange-600 mr-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Mastery Rate</p>
                  <p className="text-lg font-semibold">{stats.masteryRate}%</p>
                </div>
              </div>
            </div>
            <div className="bg-cyan-500/10 p-4 rounded-lg">
              <div className="flex items-center">
                <Target className="h-5 w-5 text-cyan-600 mr-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Class Rank</p>
                  <p className="text-lg font-semibold">#{stats.rank}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="exercises">Exercises</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Progress Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <StudentProgressChart data={progressData} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Topic Mastery</CardTitle>
            </CardHeader>
            <CardContent>
              <TopicMasteryBars data={topicMastery} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm font-medium">{student.progress}%</span>
                  </div>
                  <Progress value={student.progress} className="h-2" indicatorColor="bg-cyan-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Exercises</h4>
                    <div className="text-2xl font-bold">{student.exercisesCompleted}<span className="text-sm font-normal">/{student.exercisesTotal}</span></div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Modules</h4>
                    <div className="text-2xl font-bold">12<span className="text-sm font-normal">/15</span></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityTimeline activities={recentActivity} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="exercises" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Exercise Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>JavaScript Fundamentals</span>
                  <Badge variant="default">Completed</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>React Basics</span>
                  <Badge variant="default">Completed</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>TypeScript Deep Dive</span>
                  <Badge variant="secondary">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Advanced Hooks</span>
                  <Badge variant="outline">Not Started</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}