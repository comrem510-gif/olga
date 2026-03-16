import { Course } from "@/mock/courses"
import { ProgressBar } from "@/components/progress/ProgressBar"
import { Button } from "@/components/ui/button"
import { PlayCircle, Clock, Award, ChevronRight, Star, Users } from "lucide-react"
import Link from "next/link"

interface CourseHeroProps {
  course: Course
}

export function CourseHero({ course }: CourseHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 shadow-2xl shadow-slate-900/20 border border-slate-800 p-8 md:p-16 text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img src={course.image} alt={course.title} className="w-full h-full object-cover scale-105 blur-sm opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] z-20 mix-blend-screen" />
      </div>
      
      <div className="relative z-30 max-w-4xl flex flex-col gap-8">
        <div className="flex items-center gap-3 text-xs font-black text-white/50 uppercase tracking-widest">
          <Link href="/" className="hover:text-white transition-colors">Каталог</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-indigo-400">Обучение</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
          {course.title}
        </h1>
        
        <p className="text-lg md:text-xl text-white/70 leading-relaxed font-medium max-w-2xl">
          {course.description}
        </p>
        
        <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-white/80 mt-4">
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
            <Clock className="w-5 h-5 text-indigo-400" />
            <div className="flex flex-col">
              <span className="text-white">{course.totalLessons}</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest">Уроков</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
            <Users className="w-5 h-5 text-emerald-400" />
            <div className="flex flex-col">
              <span className="text-white">{course.studentsCount ? `${(course.studentsCount / 1000).toFixed(1)}k+` : '1.2k+'}</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest">Студентов</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
            <Star className="w-5 h-5 text-amber-400" />
            <div className="flex flex-col">
              <span className="text-white">{course.rating || '4.9'}</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest">Рейтинг</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
            <img src="https://picsum.photos/seed/anna/100/100" alt={course.instructor} className="w-8 h-8 rounded-full border border-white/20" />
            <div className="flex flex-col">
              <span className="text-white">{course.instructor}</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest">Куратор</span>
            </div>
          </div>
        </div>

        <div className="max-w-md mt-6 bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10">
          <div className="flex justify-between text-sm font-bold mb-4">
            <span className="text-white/70">Ваш прогресс</span>
            <span className="text-white">{course.progress}%</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${course.progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
