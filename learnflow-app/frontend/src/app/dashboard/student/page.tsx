'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, CheckCircle, Trophy, Clock, BookOpen, Play, TrendingUp, Calendar, Target } from 'lucide-react';

import { DashboardHeader } from '@/app/components/dashboard/header';
import { DashboardSidebar } from '@/app/components/dashboard/sidebar';
import { StatsCard } from '@/app/components/dashboard/stats-card';
import { TopicCard } from '@/app/components/dashboard/topic-card';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

export default function StudentDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data for dashboard
  const statsData = [
    {
      title: "Current Streak",
      value: "12 days",
      change: 3,
      icon: <Flame className="h-6 w-6" />,
      trend: "up"
    },
    {
      title: "Topics Mastered",
      value: "8 / 12",
      change: 2,
      icon: <CheckCircle className="h-6 w-6" />,
      trend: "up"
    },
    {
      title: "Exercises Completed",
      value: "24",
      change: 5,
      icon: <Trophy className="h-6 w-6" />,
      trend: "up"
    },
    {
      title: "Study Time",
      value: "18h 30m",
      change: 12,
      icon: <Clock className="h-6 w-6" />,
      trend: "up"
    }
  ];

  const topicsData = [
    {
      id: 1,
      title: "Python Basics",
      description: "Variables, data types, and operators",
      progress: 100,
      difficulty: "easy",
      completed: true
    },
    {
      id: 2,
      title: "Control Flow",
      description: "Conditionals and loops",
      progress: 75,
      difficulty: "easy",
      completed: false
    },
    {
      id: 3,
      title: "Functions",
      description: "Defining and calling functions",
      progress: 45,
      difficulty: "medium",
      completed: false
    },
    {
      id: 4,
      title: "Data Structures",
      description: "Lists, tuples, dictionaries",
      progress: 20,
      difficulty: "medium",
      completed: false
    }
  ];

  const recentActivities = [
    { id: 1, action: "Completed", item: "Loops Exercise", time: "2 hours ago" },
    { id: 2, action: "Started", item: "Functions Module", time: "1 day ago" },
    { id: 3, action: "Achieved", item: "Python Basics Badge", time: "2 days ago" },
    { id: 4, action: "Submitted", item: "Assignment 3", time: "3 days ago" }
  ];

  const recommendedTopics = [
    { id: 1, title: "Object-Oriented Programming", estimatedTime: "45 min", difficulty: "hard" },
    { id: 2, title: "File Handling", estimatedTime: "30 min", difficulty: "medium" },
    { id: 3, title: "Error Handling", estimatedTime: "25 min", difficulty: "medium" }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar className={sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-64"} />

      <div className="flex-1 overflow-auto">
        <DashboardHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="container py-8 px-4 sm:px-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Welcome back!</h1>
            <p className="text-muted-foreground">Continue your Python learning journey</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <StatsCard
                  title={stat.title}
                  value={stat.value}
                  change={stat.change}
                  icon={stat.icon}
                  trend={stat.trend}
                />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Continue Learning Section */}
            <div className="lg:col-span-2">
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="h-5 w-5" />
                    Continue Learning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {topicsData.map((topic, index) => (
                      <motion.div
                        key={topic.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <TopicCard
                          title={topic.title}
                          description={topic.description}
                          progress={topic.progress}
                          difficulty={topic.difficulty}
                          completed={topic.completed}
                          onContinue={() => console.log(`Continuing ${topic.title}`)}
                          onStart={() => console.log(`Starting ${topic.title}`)}
                        />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.action}</span> {activity.item}
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recommended Topics */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Recommended for You
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recommendedTopics.map((topic) => (
                      <div key={topic.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{topic.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{topic.estimatedTime}</Badge>
                            <Badge
                              variant={topic.difficulty === "hard" ? "destructive" :
                                     topic.difficulty === "medium" ? "secondary" : "default"}
                            >
                              {topic.difficulty}
                            </Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          Start
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}