'use client'

import Link from 'next/link'
import { Code2, Menu, X, Moon, Sun, BookOpen, GraduationCap, Users, Settings } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  // Initialize dark mode from localStorage or system preference
  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true' ||
      (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches)
    setDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 header-border border-b header-bg backdrop-blur-md supports-[backdrop-filter]:header-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between relative">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 text-decoration-none ">
              <div className="rounded-xl bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 p-2 inline-flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-cyan-600/25 dark:hover:shadow-cyan-400/25 hover:-translate-y-0.5 flex-shrink-0">
                <Code2 className="h-5 w-5 text-white dark:text-slate-900 stroke-[2.5]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent leading-none inline-block">
                LearnFlow
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              <Link
                href="#features"
                className="text-sm font-semibold nav-link tracking-tight transition-colors duration-200 whitespace-nowrap relative pb-1 group"
              >
                Features
                <span className="absolute bottom-0 left-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
              </Link>
              <Link
                href="#how-it-works"
                className="text-sm font-semibold nav-link tracking-tight transition-colors duration-200 whitespace-nowrap relative pb-1 group"
              >
                How It Works
                <span className="absolute bottom-0 left-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
              </Link>
              <Link
                href="#courses"
                className="text-sm font-semibold nav-link tracking-tight transition-colors duration-200 whitespace-nowrap relative pb-1 group"
              >
                Courses
                <span className="absolute bottom-0 left-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
              </Link>
              <Link
                href="#about"
                className="text-sm font-semibold nav-link tracking-tight transition-colors duration-200 whitespace-nowrap relative pb-1 group"
              >
                About
                <span className="absolute bottom-0 left-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
              </Link>
              <Link
                href="#testimonials"
                className="text-sm font-semibold nav-link tracking-tight transition-colors duration-200 whitespace-nowrap relative pb-1 group"
              >
                Testimonials
                <span className="absolute bottom-0 left-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
              </Link>
            </nav>

            {/* Desktop CTA Buttons & Theme Toggle */}
            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              {/* Theme Toggle Button */}
              {/* <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg nav-link transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 stroke-[2]" />
                ) : (
                  <Moon className="h-5 w-5 stroke-[2]" />
                )}
              </button> */}

<Link
                href="/auth/login"
                className="text-sm font-semibold nav-link py-2 px-4 tracking-tight transition-colors duration-300 whitespace-nowrap hover:border-2 border-cyan-200 rounded-[10px] cursor-pointer"
              >
                Login
              </Link>
              <Link
                href="/dashboard"
                className="text-sm font-bold text-white  py-2.5 px-6 rounded-lg bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 shadow-sm shadow-cyan-600/25 dark:shadow-cyan-400/25 hover:shadow-md hover:shadow-cyan-600/30 dark:hover:shadow-cyan-400/30 transition-all duration-300 hover:from-cyan-700 hover:to-teal-600 dark:hover:from-cyan-500 dark:hover:to-teal-500 whitespace-nowrap inline-flex items-center justify-center border-0 cursor-pointer"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="flex md:hidden items-center gap-2">
              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 nav-link bg-transparent border-none cursor-pointer transition-colors duration-200"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 stroke-[2]" />
                ) : (
                  <Moon className="h-5 w-5 stroke-[2]" />
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="flex p-2 nav-link bg-transparent border-none cursor-pointer transition-colors duration-200"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 stroke-[2]" />
                ) : (
                  <Menu className="h-6 w-6 stroke-[2]" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="block md:hidden pt-4 mt-4 pb-6 header-border border-t">
              <nav className="flex flex-col gap-1">
                <Link
                  href="#features"
                  className="text-sm font-semibold nav-link py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <GraduationCap className="h-4 w-4" />
                  Features
                </Link>
                <Link
                  href="#how-it-works"
                  className="text-sm font-semibold nav-link py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Settings className="h-4 w-4" />
                  How It Works
                </Link>
                <Link
                  href="#courses"
                  className="text-sm font-semibold nav-link py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <BookOpen className="h-4 w-4" />
                  Courses
                </Link>
                <Link
                  href="#about"
                  className="text-sm font-semibold nav-link py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Users className="h-4 w-4" />
                  About
                </Link>
                <Link
                  href="#testimonials"
                  className="text-sm font-semibold nav-link py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Users className="h-4 w-4" />
                  Testimonials
                </Link>

                <div className="flex flex-col gap-3 mt-4 pt-4 header-border border-t">
                  <Link
                    href="/auth/login"
                    className="text-sm font-bold nav-link py-3 px-6 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-center transition-all duration-200 hover:border-cyan-600 dark:hover:border-cyan-400 bg-transparent"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/dashboard"
                    className="text-sm font-bold text-white  py-3 px-6 rounded-lg bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 shadow-sm shadow-cyan-600/25 dark:shadow-cyan-400/25 transition-all duration-300 hover:from-cyan-700 hover:to-teal-600 dark:hover:from-cyan-500 dark:hover:to-teal-500 text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}