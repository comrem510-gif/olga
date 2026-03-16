"use client"

import { useState, use } from "react"
import { courses } from "@/mock/courses"
import { lessons } from "@/mock/lessons"
import { CourseHero } from "@/components/course/CourseHero"
import { LessonList } from "@/components/course/LessonList"
import { LessonPlayer } from "@/components/course/LessonPlayer"
import { ChatPanel } from "@/components/chat/ChatPanel"
import { PaywallModal } from "@/components/course/PaywallModal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const course = courses.find((c) => c.id === courseId)
  const courseLessons = lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order)
  
  const [activeLessonId, setActiveLessonId] = useState(courseLessons[0]?.id)
  const [localLessons, setLocalLessons] = useState(courseLessons)
  const [isPaywallOpen, setIsPaywallOpen] = useState(false)

  if (!course) {
    return <div className="p-10 text-center text-slate-400 font-bold text-xl">Курс не найден</div>
  }

  const activeLesson = localLessons.find((l) => l.id === activeLessonId)

  const handleComplete = (id: string) => {
    setLocalLessons(localLessons.map(l => 
      l.id === id ? { ...l, isCompleted: !l.isCompleted } : l
    ))
  }

  const handleSelectLesson = (id: string, isLocked?: boolean) => {
    if (isLocked) {
      setIsPaywallOpen(true)
    } else {
      setActiveLessonId(id)
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-[#F8F9FA]">
      <div className="p-6 md:p-10">
        <CourseHero course={course} />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[340px_1fr_340px] xl:grid-cols-[400px_1fr_400px] gap-8 px-6 md:px-10 pb-10">
        {/* Left Sidebar - Lessons */}
        <div className="hidden lg:block h-[calc(100vh-4rem-240px)] sticky top-24">
          <LessonList 
            lessons={localLessons} 
            activeLessonId={activeLessonId} 
            onSelectLesson={handleSelectLesson} 
          />
        </div>

        {/* Mobile Tabs for Lessons/Chat */}
        <div className="lg:hidden">
          <Tabs defaultValue="player" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white rounded-2xl p-2 shadow-sm border border-slate-100 h-auto">
              <TabsTrigger value="lessons" className="rounded-xl py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Уроки</TabsTrigger>
              <TabsTrigger value="player" className="rounded-xl py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Плеер</TabsTrigger>
              <TabsTrigger value="chat" className="rounded-xl py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Чат</TabsTrigger>
            </TabsList>
            <TabsContent value="lessons" className="mt-6">
              <div className="h-[600px]">
                <LessonList 
                  lessons={localLessons} 
                  activeLessonId={activeLessonId} 
                  onSelectLesson={handleSelectLesson} 
                />
              </div>
            </TabsContent>
            <TabsContent value="player" className="mt-6">
              {activeLesson && (
                <LessonPlayer lesson={activeLesson} onComplete={handleComplete} />
              )}
            </TabsContent>
            <TabsContent value="chat" className="mt-6">
              <div className="h-[700px]">
                <ChatPanel />
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Center - Video Player (Desktop) */}
        <div className="hidden lg:block overflow-y-auto">
          {activeLesson && (
            <LessonPlayer lesson={activeLesson} onComplete={handleComplete} />
          )}
        </div>

        {/* Right Sidebar - Chat (Desktop) */}
        <div className="hidden lg:block h-[calc(100vh-4rem-240px)] sticky top-24">
          <ChatPanel />
        </div>
      </div>

      <PaywallModal isOpen={isPaywallOpen} onClose={() => setIsPaywallOpen(false)} />
    </div>
  )
}
