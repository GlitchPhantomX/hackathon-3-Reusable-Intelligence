'use client'

import Link from 'next/link'
import { Github, Twitter, Linkedin, Mail, Code2, Sparkles, Heart, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:72px_72px]"></div>
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="mb-6">
            <Link href="/" className="flex items-center gap-2.5 text-decoration-none flex-shrink-0">
              <div className="rounded-xl bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 p-2 inline-flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-cyan-600/25 dark:hover:shadow-cyan-400/25 hover:-translate-y-0.5 flex-shrink-0">
                <Code2 className="h-5 w-5 text-white stroke-[2.5]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-cyan-600 to-teal-500 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent leading-none inline-block">
                LearnFlow
              </span>
            </Link>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
              Master Python with AI-powered mentorship. Join thousands of developers leveling up their coding skills every day.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Mail, href: '#', label: 'Email' }
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="group relative w-10 h-10 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-cyan-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 to-teal-500/0 group-hover:from-cyan-500/10 group-hover:to-teal-500/10 transition-all"></div>
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Product */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Product</h3>
              <ul className="space-y-3">
                {[
                  { name: 'Features', href: '/features' },
                  { name: 'Pricing', href: '/pricing' },
                  { name: 'FAQ', href: '/faq' },
                  { name: 'Roadmap', href: '/roadmap' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Company</h3>
              <ul className="space-y-3">
                {[
                  { name: 'About', href: '/about' },
                  { name: 'Blog', href: '/blog' },
                  { name: 'Careers', href: '/careers' },
                  { name: 'Press', href: '/press' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Resources</h3>
              <ul className="space-y-3">
                {[
                  { name: 'Documentation', href: '/docs' },
                  { name: 'Tutorials', href: '/tutorials' },
                  { name: 'Community', href: '/community' },
                  { name: 'Support', href: '/support' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Legal</h3>
              <ul className="space-y-3">
                {[
                  { name: 'Privacy Policy', href: '/privacy' },
                  { name: 'Terms of Service', href: '/terms' },
                  { name: 'Cookie Policy', href: '/cookies' },
                  { name: 'Licenses', href: '/licenses' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-sm p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-teal-500/5"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">Stay Updated</h3>
                </div>
                <p className="text-slate-400">Get the latest Python tips, tutorials, and updates delivered to your inbox.</p>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-64 px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 text-white placeholder:text-slate-500 transition-all"
                />
                <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-105 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-slate-500">
              <p className="flex items-center gap-2">
                © {currentYear} LearnFlow. Built with 
                <Heart className="h-4 w-4 text-cyan-500 inline animate-pulse" /> 
                for developers
              </p>
              <div className="flex items-center gap-4">
                <span className="hidden md:inline text-slate-700">•</span>
                <Link href="/sitemap" className="hover:text-cyan-400 transition-colors">Sitemap</Link>
                <span className="text-slate-700">•</span>
                <Link href="/status" className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  All systems operational
                </Link>
              </div>
            </div>

            {/* Language Selector */}
            {/* <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 text-slate-400 hover:text-cyan-400 transition-all text-sm">
                <span>🌐</span>
                <span>English</span>
              </button>
            </div> */}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </footer>
  )
}