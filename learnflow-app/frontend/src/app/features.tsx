'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Zap, Brain, Code2, BarChart3, Target, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Brain className="h-6 w-6" />,
    title: "Personalized AI Tutoring",
    description: "Get instant help from AI tutors specialized in Python concepts"
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Interactive Code Editor",
    description: "Write, run, and debug Python code directly in your browser"
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Real-time Feedback",
    description: "Receive immediate feedback on your code quality and performance"
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Progress Tracking",
    description: "Monitor your learning journey with detailed analytics"
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Adaptive Learning",
    description: "Curriculum adjusts to your skill level and learning pace"
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Community Support",
    description: "Join a community of learners and share your progress"
  }
];

export function Features() {
  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">

      {/* Background Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-32 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-32 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl"></div>

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="animate-slide-in-left text-center mb-20 max-w-3xl mx-auto mt-10">
  <h2 className="text-5xl sm:text-6xl lg:text-6xl xl:text-[70px] font-bold leading-[1.05] tracking-tight mb-6">

    <span className="block text-white mb-2">
      Powerful Features
    </span>

    <span className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
      For Your Success
    </span>

  </h2>

  <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
    Everything you need to master Python with AI-powered guidance.
  </p>
</div>


        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card className="group relative h-full rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-8 text-center hover:border-cyan-500/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]">

                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <CardHeader className="relative z-10 p-0 mb-5">
                  <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10 p-0">
                  <CardTitle className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </CardTitle>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>

              </Card>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
