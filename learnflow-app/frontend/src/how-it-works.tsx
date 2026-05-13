'use client';

import { Card, CardContent } from '@/app/components/ui/card';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Code2, Rocket, TrendingUp, CheckCircle2, ArrowRight, Zap } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: "Sign Up",
    description: "Create your free account in seconds and join thousands of learners",
    icon: Sparkles,
    color: "from-cyan-500 to-teal-500"
  },
  {
    number: 2,
    title: "Choose Your Path",
    description: "Select topics or let our AI assess your current skill level",
    icon: Brain,
    color: "from-teal-500 to-cyan-500"
  },
  {
    number: 3,
    title: "Learn & Practice",
    description: "Work through interactive lessons with real-time coding exercises",
    icon: Code2,
    color: "from-cyan-500 to-teal-500"
  },
  {
    number: 4,
    title: "Get AI Help",
    description: "Ask questions anytime and receive instant, personalized explanations",
    icon: Zap,
    color: "from-teal-500 to-cyan-500"
  },
  {
    number: 5,
    title: "Track Progress",
    description: "Watch your mastery scores improve and celebrate milestones",
    icon: TrendingUp,
    color: "from-cyan-500 to-teal-500"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

const iconVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15
    }
  }
};

export function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-sm mb-6"
          >
            <Rocket className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">Your Journey to Python Mastery</span>
          </motion.div>

          <motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  viewport={{ once: true }}
  className="text-5xl sm:text-6xl lg:text-6xl xl:text-[70px] font-bold leading-[1.05] tracking-tight mb-6"
>
  <span className="block text-white mb-2">
    Start Learning in
  </span>

  <span className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
    5 Simple Steps
  </span>
</motion.h2>


          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Our AI-powered platform makes learning Python intuitive and engaging. 
            Follow these steps to accelerate your coding journey.
          </motion.p>
        </div>

        {/* Steps Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto relative"
        >
          {/* Animated Connection Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/20 via-teal-500/20 to-cyan-500/20 hidden sm:block md:-translate-x-1/2"></div>

          {/* Steps */}
          <div className="space-y-8 md:space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
                >
                  {/* Left/Right Content */}
                  <div className={`md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.15 }}
                      viewport={{ once: true }}
                    >
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 flex items-center gap-3 justify-center md:justify-start">
                        {isEven && <span className="hidden md:inline">{step.title}</span>}
                        {!isEven && (
                          <>
                            <span className="hidden md:inline">{step.title}</span>
                          </>
                        )}
                        <span className="md:hidden">{step.title}</span>
                      </h3>
                      <p className="text-slate-400 text-base md:text-lg leading-relaxed text-center md:text-left">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Icon */}
                  <div className="md:absolute md:left-1/2 md:-translate-x-1/2 z-20">
                    <motion.div
                      variants={iconVariants}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative group"
                    >
                      {/* Glow Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                      
                      {/* Icon Container */}
                      <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl border border-white/10 group-hover:border-white/20 transition-all duration-300`}>
                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                      </div>

                      {/* Number Badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center shadow-lg">
                        <span className="text-sm font-bold text-cyan-400">{step.number}</span>
                      </div>

                      {/* Pulse Animation */}
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-20 animate-pulse`}></div>
                    </motion.div>
                  </div>

                  {/* Right/Left Spacer */}
                  <div className="md:w-1/2 hidden md:block"></div>

                  {/* Connection Dots */}
                  {index < steps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                      viewport={{ once: true }}
                      className="absolute left-8 md:left-1/2 md:-translate-x-1/2 bottom-0 translate-y-1/2 hidden sm:block"
                    >
                      <div className="w-3 h-3 rounded-full bg-cyan-400/50 animate-pulse"></div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-cyan-400" />
                <span className="text-slate-200 text-lg font-medium">Ready to start your journey?</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"

              >
                Get Started Free
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Brain, text: "AI-Powered Learning" },
            { icon: Zap, text: "Instant Feedback" },
            { icon: Rocket, text: "Fast-Track Progress" }
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 backdrop-blur-sm group hover:border-cyan-500/30 transition-all duration-300"
            >
              <feature.icon className="h-5 w-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="text-slate-300 font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}