'use client'
import { Features } from '@/app/features'
import { HowItWorks } from '@/how-it-works'
import { Testimonials } from '@/app/components/landing/testimonials'
import { Cta } from '@/app/cta'
import Footer from '@/app/footer'
import Header from '@/app/Header'
import Hero from '@/app/hero'

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden lg:px-20">
      {/* Global Background Effects - Optional */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-300/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-slate-300/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full">
        <Header />
        <main className="w-full">
          <Hero />
          <Features />
          <HowItWorks />
          <Testimonials />
          <Cta />
        </main>
        <Footer /> 
      </div>
    </div>
  )
}