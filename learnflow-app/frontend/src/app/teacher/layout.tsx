import { TeacherSidebar } from '@/app/components/teacher/layout/teacher-sidebar'
import { TeacherNavbar } from '@/app/components/teacher/layout/teacher-navbar'
import { MobileNav } from '@/app/components/teacher/layout/mobile-nav'

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full">
      <div className="hidden md:flex">
        <TeacherSidebar />
      </div>
      <div className="flex flex-col flex-1">
        <TeacherNavbar />
        <div className="md:hidden fixed top-4 left-4 z-50">
          <MobileNav />
        </div>
        <main className="flex-1 p-6 bg-background pt-16 md:pt-6 md:ml-0">
          {children}
        </main>
      </div>
    </div>
  )
}