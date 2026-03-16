import { Lesson } from "@/mock/lessons"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle, PlayCircle, FileText, Lock } from "lucide-react"
import { motion } from "motion/react"

interface LessonListProps {
  lessons: Lesson[]
  activeLessonId: string
  onSelectLesson: (id: string, isLocked?: boolean) => void
}

export function LessonList({ lessons, activeLessonId, onSelectLesson }: LessonListProps) {
  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
      <div className="p-8 border-b border-slate-100 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Программа</h2>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{lessons.filter(l => l.isCompleted).length} из {lessons.length} уроков пройдено</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {lessons.map((lesson) => {
          const isActive = lesson.id === activeLessonId
          return (
            <motion.button
              key={lesson.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectLesson(lesson.id, lesson.isLocked)}
              className={cn(
                "w-full text-left p-6 rounded-[2rem] transition-all duration-300 group relative overflow-hidden",
                isActive 
                  ? "bg-indigo-600 shadow-lg shadow-indigo-200/50" 
                  : lesson.isLocked 
                    ? "bg-slate-50/50 border border-slate-100 opacity-70 hover:opacity-100" 
                    : "bg-slate-50 hover:bg-slate-100 border border-slate-100"
              )}
            >
              <div className="relative z-10 flex items-start gap-5">
                <div className="mt-1 shrink-0">
                  {lesson.isLocked ? (
                    <Lock className="w-7 h-7 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                  ) : lesson.isCompleted ? (
                    <CheckCircle2 className={cn("w-7 h-7", isActive ? "text-white" : "text-emerald-500")} />
                  ) : isActive ? (
                    <PlayCircle className="w-7 h-7 text-white" />
                  ) : (
                    <Circle className="w-7 h-7 text-slate-300 group-hover:text-slate-400 transition-colors" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className={cn(
                    "text-base font-black mb-3 transition-colors leading-tight",
                    isActive ? "text-white" : "text-slate-900"
                  )}>
                    {lesson.order}. {lesson.title}
                  </h4>
                  <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                    <span className={isActive ? "text-indigo-200" : "text-slate-400"}>{lesson.duration}</span>
                    {lesson.hasHomework && (
                      <span className={cn(
                        "flex items-center gap-1.5 px-2.5 py-1 rounded-lg",
                        isActive ? "bg-white/20 text-white" : lesson.isLocked ? "bg-slate-200 text-slate-500" : "bg-indigo-100 text-indigo-600"
                      )}>
                        <FileText className="w-3.5 h-3.5" />
                        ДЗ
                      </span>
                    )}
                    {isActive && (
                      <span className="text-white bg-white/20 px-2.5 py-1 rounded-lg">Смотрите сейчас</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
