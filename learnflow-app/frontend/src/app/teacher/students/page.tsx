'use client'

import { useState } from 'react'
import { Button } from '@/app/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/app/components/ui/tabs'
import { ViewToggle } from '@/app/components/teacher/shared/view-toggle'
import { FilterBar } from '@/app/components/teacher/shared/filter-bar'
import { StudentCard } from '@/app/components/teacher/students/student-card'
import { DataTable } from '@/app/components/teacher/shared/data-table'
import { AddStudentModal } from '@/app/components/teacher/students/add-student-modal'
import { Student } from '@/lib/types/teacher'
import { studentColumns } from '@/app/components/teacher/students/student-columns'

export default function StudentsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterClass, setFilterClass] = useState('')

  // Mock data for now - will be replaced with API call
  const mockStudents: Student[] = [
    {
      id: '1',
      name: 'Maya Ahmed',
      email: 'maya@example.com',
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

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesClass = !filterClass || student.class === filterClass
    return matchesSearch && matchesClass
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Students</h1>
          <p className="text-muted-foreground">
            Manage and track student progress
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          Add Student
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Student List</CardTitle>
          <div className="flex items-center gap-4">
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              filters={[
                { key: 'class', label: 'Class', options: ['CS-A', 'CS-B', 'CS-C'] }
              ]}
              onFilterChange={(key, value) => {
                if (key === 'class') setFilterClass(value as string)
              }}
            />
            <ViewToggle viewMode={viewMode} onViewChange={setViewMode} />
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStudents.map((student) => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          ) : (
            <DataTable
              columns={studentColumns}
              data={filteredStudents}
              searchKey="name"
            />
          )}
        </CardContent>
      </Card>

      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}