'use client'

import Link from 'next/link'
import { Sparkles, Zap, ArrowRight, Code2, CheckCircle2, Play, Brain, Rocket, Target } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-float-reverse"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 py-10 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Top Badge */}
          <div className="flex justify-center animate-slide-down">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-[12px] font-medium text-cyan-300">Trusted by 10,000+ developers worldwide</span>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column - Content (Spans 7 columns) */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">

              {/* Main Heading - Improved Typography */}
              <div className="animate-slide-in-left">
              <h1 className="text-5xl sm:text-6xl lg:text-6xl xl:text-[100px] font-bold leading-[1.05] tracking-tight mb-6 mx-auto lg:mx-0 max-w-3xl lg:max-w-none">
                  <span className="block text-white mb-2">
                    Learn Python
                  </span>
                  <span className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
  AI-Powered Precision
</span>

                </h1>
              </div>

              {/* Description - Better Readability */}
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-slide-in-left stagger-1">
                Experience personalized coding education that adapts to your pace. 
                Get instant feedback, smart hints, and a curriculum designed just for you.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 animate-slide-in-left stagger-2">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm text-slate-200">Real-time feedback</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm text-slate-200">500+ exercises</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm text-slate-200">Industry projects</span>
                </div>
              </div>

              {/* CTA Buttons - Redesigned */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-in-left stagger-3">
                <Link
                  href="/dashboard"
                  className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 text-white"></div>
                  <Zap className="h-5 w-5 relative z-10 text-white" />
                  <span className="relative z-10 text-white">Start Free Trial</span>
                  <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform relative z-10" />
                </Link>

                <Link
                  href="#demo"
                  className="group inline-flex items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 backdrop-blur-sm px-8 py-4 rounded-xl font-semibold text-base text-slate-200 hover:text-white transition-all duration-300 hover:border-cyan-500/50"
                >
                  <Play className="h-5 w-5" />
                  <span>Watch Demo</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <p className="text-sm text-slate-500 animate-slide-in-left stagger-4 flex items-center justify-center lg:justify-start gap-2 flex-wrap">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  No credit card required
                </span>
                <span className="text-slate-700">•</span>
                <span>7-day free trial</span>
                <span className="text-slate-700">•</span>
                <span>Cancel anytime</span>
              </p>
            </div>

            {/* Right Column - Interactive Visual (Spans 5 columns) */}
            <div className="lg:col-span-5 relative animate-slide-in-right stagger-2">
              
              {/* Main Card - Bento Box Style */}
              <div className="relative space-y-4">
                
                {/* Top Card - Code Snippet */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl transform hover:scale-[1.02] transition-all duration-500 group">
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Window Header */}
                  <div className="flex items-center justify-between px-5 py-3 bg-slate-900/50 border-b border-slate-700/50 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">python_mastery.py</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-cyan-400" />
                    </div>
                  </div>

                  {/* Code Content */}
                  <div className="p-6 font-mono text-sm leading-relaxed relative z-10">
                    <div className="space-y-2">
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">1</span>
                        <span>
                          <span className="text-purple-400">class</span>{' '}
                          <span className="text-cyan-400">AITutor</span>
                          <span className="text-slate-300">:</span>
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">2</span>
                        <span className="pl-6">
                          <span className="text-purple-400">def</span>{' '}
                          <span className="text-yellow-300">__init__</span>
                          <span className="text-slate-300">(</span>
                          <span className="text-orange-300">self</span>
                          <span className="text-slate-300">):</span>
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">3</span>
                        <span className="pl-12">
                          <span className="text-orange-300">self</span>
                          <span className="text-slate-300">.</span>
                          <span className="text-cyan-300">analyze_code</span>
                          <span className="text-slate-300">()</span>
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">4</span>
                        <span className="pl-12">
                          <span className="text-orange-300">self</span>
                          <span className="text-slate-300">.</span>
                          <span className="text-cyan-300">provide_hints</span>
                          <span className="text-slate-300">()</span>
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">5</span>
                        <span className="pl-12">
                          <span className="text-purple-400">return</span>{' '}
                          <span className="text-green-400">"Success!"</span>
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-slate-600 select-none w-6 text-right">6</span>
                        <span className="pl-6">
                          <span className="inline-block w-2 h-5 bg-cyan-400 animate-pulse"></span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* AI Status Badge */}
                  <div className="absolute top-3 right-3 z-20">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30 backdrop-blur-sm">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                      <span className="text-xs font-medium text-cyan-300">AI Active</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row - Two Cards */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Stats Card */}
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-5 group hover:border-cyan-500/30 transition-all duration-300">
                    <div className="relative z-10">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center mb-3">
                        <Brain className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">98%</div>
                      <div className="text-xs text-slate-400">Success Rate</div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Feature Card */}
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-5 group hover:border-teal-500/30 transition-all duration-300">
                    <div className="relative z-10">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-3">
                        <Rocket className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">500+</div>
                      <div className="text-xs text-slate-400">Exercises</div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                </div>

                {/* Floating Achievement Badge */}
                <div className="absolute -top-6 -right-6 z-30 animate-float">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-2xl blur-xl opacity-50"></div>
                    <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-500/50 rounded-2xl p-4 shadow-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                          <Target className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Level Up!</div>
                          <div className="text-xs text-slate-400">Course 50% Complete</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-teal-500/20 to-transparent rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>

          {/* Bottom Stats Bar */}
          <div className="mt-20 animate-slide-up stagger-5">
            <div className="flex flex-wrap justify-center gap-12 px-8 py-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">10,000+</div>
                <div className="text-sm text-slate-400">Active Students</div>
              </div>
              <div className="h-12 w-px bg-slate-700 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">500+</div>
                <div className="text-sm text-slate-400">Code Exercises</div>
              </div>
              <div className="h-12 w-px bg-slate-700 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">50+</div>
                <div className="text-sm text-slate-400">Industry Projects</div>
              </div>
              <div className="h-12 w-px bg-slate-700 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-sm text-slate-400">AI Assistance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}