import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')
  const classFilter = searchParams.get('class')

  // Mock data for now
  let students = [
    {
      id: '1',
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
    },
    {
      id: '2',
      name: 'John Smith',
      email: 'john@example.com',
      avatar: '',
      class: 'CS-B',
      joinDate: '2024-01-20',
      progress: 85,
      exercisesCompleted: 17,
      exercisesTotal: 20,
      streak: 12,
      lastActive: '2024-02-10T11:15:00Z',
      status: 'active'
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      avatar: '',
      class: 'CS-A',
      joinDate: '2024-01-10',
      progress: 45,
      exercisesCompleted: 9,
      exercisesTotal: 20,
      streak: 2,
      lastActive: '2024-02-09T16:45:00Z',
      status: 'active'
    },
    {
      id: '4',
      name: 'David Chen',
      email: 'david@example.com',
      avatar: '',
      class: 'CS-C',
      joinDate: '2024-01-25',
      progress: 92,
      exercisesCompleted: 18,
      exercisesTotal: 20,
      streak: 18,
      lastActive: '2024-02-10T09:30:00Z',
      status: 'active'
    },
    {
      id: '5',
      name: 'Emma Rodriguez',
      email: 'emma@example.com',
      avatar: '',
      class: 'CS-B',
      joinDate: '2024-01-18',
      progress: 60,
      exercisesCompleted: 12,
      exercisesTotal: 20,
      streak: 5,
      lastActive: '2024-02-08T13:20:00Z',
      status: 'inactive'
    }
  ]

  // Apply filters
  if (search) {
    students = students.filter(student =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (classFilter && classFilter !== '') {
    students = students.filter(student => student.class === classFilter)
  }

  return Response.json({ students })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Mock creation logic
    const newStudent = {
      id: `student-${Date.now()}`,
      ...body,
      joinDate: new Date().toISOString(),
      progress: 0,
      exercisesCompleted: 0,
      exercisesTotal: 0,
      streak: 0,
      lastActive: new Date().toISOString(),
      status: 'active'
    }

    return Response.json({ success: true, student: newStudent })
  } catch (error) {
    return Response.json({ success: false, error: 'Failed to create student' }, { status: 500 })
  }
}