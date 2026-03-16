import { useState } from "react"
import { Lesson } from "@/mock/lessons"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, Play, Volume2, Maximize, Settings, FileText, UploadCloud } from "lucide-react"
import { motion } from "motion/react"

interface LessonPlayerProps {
  lesson: Lesson
  onComplete: (id: string) => void
}

export function LessonPlayer({ lesson, onComplete }: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
      <div className="relative aspect-video bg-slate-900 overflow-hidden group">
        {lesson.videoUrl.includes("vkvideo.ru") ? (
          <>
            {!isPlaying && lesson.poster && (
              <div 
                className="absolute inset-0 z-10 cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                <img 
                  id="poster-img"
                  src={lesson.poster} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors duration-500">
                  <div className="w-20 h-20 bg-indigo-600/90 rounded-full flex items-center justify-center text-white shadow-[0_0_40px_rgba(79,70,229,0.5)] group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm">
                    <Play className="w-10 h-10 ml-2" />
                  </div>
                </div>
              </div>
            )}
            <iframe 
              src={isPlaying ? `${lesson.videoUrl}&autoplay=1` : lesson.videoUrl} 
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture;" 
              allowFullScreen
            />
          </>
        ) : (
          <>
            <video 
              src={lesson.videoUrl} 
              className="w-full h-full object-cover"
              poster={lesson.poster || "https://picsum.photos/seed/video-poster/1920/1080"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-10">
              <div className="flex items-center gap-6 text-white">
                <button className="hover:text-indigo-400 transition-colors hover:scale-110 transform"><Play className="w-8 h-8" /></button>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-indigo-500 rounded-full" />
                </div>
                <span className="text-sm font-black tabular-nums tracking-widest">05:12 / {lesson.duration}</span>
                <button className="hover:text-indigo-400 transition-colors"><Volume2 className="w-6 h-6" /></button>
                <button className="hover:text-indigo-400 transition-colors"><Settings className="w-6 h-6" /></button>
                <button className="hover:text-indigo-400 transition-colors"><Maximize className="w-6 h-6" /></button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="p-8 md:p-12 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={lesson.id}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight leading-tight">{lesson.title}</h1>
              <p className="text-lg text-slate-500 leading-relaxed font-medium">{lesson.description}</p>
            </div>
            
            <Button 
              onClick={() => onComplete(lesson.id)}
              variant={lesson.isCompleted ? "secondary" : "default"}
              size="lg"
              className="shrink-0 h-14 px-8 rounded-2xl font-black text-base shadow-md"
            >
              {lesson.isCompleted ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" />
                  Урок пройден
                </>
              ) : (
                "Завершить урок"
              )}
            </Button>
          </div>

          <Tabs defaultValue="notes" className="w-full mt-4">
            <TabsList className="w-full justify-start border-b border-slate-100 rounded-none bg-transparent p-0 h-auto space-x-8">
              <TabsTrigger value="notes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-black text-slate-400 data-[state=active]:text-indigo-600 uppercase tracking-widest transition-colors">
                Конспекты
              </TabsTrigger>
              <TabsTrigger value="homework" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-black text-slate-400 data-[state=active]:text-indigo-600 uppercase tracking-widest transition-colors">
                Домашнее задание
              </TabsTrigger>
              <TabsTrigger value="materials" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-black text-slate-400 data-[state=active]:text-indigo-600 uppercase tracking-widest transition-colors">
                Материалы
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="notes" className="pt-10 outline-none">
              <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:font-medium prose-p:text-slate-500 prose-li:font-medium prose-li:text-slate-500">
                <h3 className="text-2xl text-slate-900 mb-6">Ключевые моменты урока</h3>
                <p className="text-lg leading-relaxed">
                  В этом уроке мы разбираем фундаментальные концепции. Убедитесь, что вы подготовили рабочее место и проверили натяжение нити перед началом работы.
                </p>
                <ul className="list-disc list-inside mt-6 space-y-4 text-lg">
                  <li>Подготовка рабочего пространства</li>
                  <li>Проверка натяжения пряжи</li>
                  <li>Контроль движения каретки</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="homework" className="pt-10 outline-none">
              <div className="bg-indigo-50/50 rounded-[2.5rem] p-10 border border-indigo-100">
                <div className="flex flex-col md:flex-row items-start gap-8">
                  <div className="w-16 h-16 rounded-3xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-200">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-black text-slate-900 mb-4">Практическое задание</h3>
                    <p className="text-slate-600 font-medium mb-8 leading-relaxed text-lg">
                      Свяжите образец кулирной гладью размером 20х20 петель. Сделайте фотографию с двух сторон и загрузите в форму ниже для проверки куратором.
                    </p>
                    <div className="border-2 border-dashed border-indigo-200 rounded-[2rem] p-10 text-center bg-white hover:bg-indigo-50/50 transition-colors cursor-pointer group">
                      <UploadCloud className="w-12 h-12 text-indigo-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                      <p className="text-slate-900 font-black mb-2 text-lg">Загрузить решение</p>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">JPG, PNG или PDF до 10MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="materials" className="pt-10 outline-none">
              <div className="bg-slate-50 rounded-[2.5rem] p-10 text-center border border-slate-100">
                <p className="text-slate-500 font-bold uppercase tracking-widest">Дополнительные материалы к уроку появятся здесь.</p>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
