'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/auth/AuthProvider';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import {
  BookOpen,
  Users,
  Calendar,
  Trophy,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';

const DashboardPage = () => {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
        return;
      }

      // Determine redirect based on user role if we have user data
      if (user) {
        if (user.role === 'student') {
          router.push('/student/dashboard');
          return;
        } else if (user.role === 'teacher') {
          router.push('/teacher/dashboard');
          return;
        }
      }

      // If user doesn't have a role assigned yet, show generic dashboard
      setDashboardData({
        stats: [
          { title: 'Courses Enrolled', value: 3, icon: BookOpen, color: 'text-blue-500' },
          { title: 'Assignments Due', value: 2, icon: Calendar, color: 'text-orange-500' },
          { title: 'Completed Lessons', value: 12, icon: CheckCircle, color: 'text-green-500' },
          { title: 'Learning Streak', value: 7, icon: Trophy, color: 'text-purple-500' },
        ],
        progress: 65,
        recentActivity: [
          { id: 1, title: 'Mathematics Quiz', course: 'Algebra 101', time: '2 hours ago', type: 'quiz' },
          { id: 2, title: 'History Assignment', course: 'World History', time: '1 day ago', type: 'assignment' },
          { id: 3, title: 'Science Lab', course: 'Biology 101', time: '2 days ago', type: 'lab' },
        ],
        upcomingEvents: [
          { id: 1, title: 'Midterm Exam', course: 'Calculus II', date: '2024-01-15', time: '9:00 AM' },
          { id: 2, title: 'Group Project', course: 'Literature', date: '2024-01-18', time: '2:00 PM' },
        ]
      });
    }
  }, [user, loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will be redirected by useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user?.name || user?.email || 'Student'}</span>
            <Button variant="outline" onClick={() => router.push('/profile')}>
              Profile
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardData?.stats.map((stat: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Progress Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Learning Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm font-medium">{dashboardData?.progress}%</span>
                  </div>
                  <Progress value={dashboardData?.progress} className="h-3" />
                  <p className="text-sm text-gray-600 mt-2">
                    You're making great progress! Keep up the good work.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  className="w-full justify-start"
                  onClick={() => router.push('/courses')}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Courses
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/assignments')}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  View Assignments
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/calendar')}
                >
                  <Clock className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity & Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-2 h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardData?.recentActivity.map((activity: any) => (
                  <div key={activity.id} className="flex items-start">
                    <div className="ml-4">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.course}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardData?.upcomingEvents.map((event: any) => (
                  <div key={event.id} className="flex items-start">
                    <div className="ml-4">
                      <p className="text-sm font-medium">{event.title}</p>
                      <p className="text-sm text-gray-600">{event.course}</p>
                      <p className="text-xs text-gray-500 mt-1">{event.date} at {event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;