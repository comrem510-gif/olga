"use client"

import Link from "next/link"
import { courses } from "@/mock/courses"
import { Button } from "@/components/ui/button"
import { PlayCircle, Clock, Award, Flame, Lock, Sparkles, ArrowRight } from "lucide-react"
import { motion } from "motion/react"

export default function Home() {
  const myCourse = courses.find(c => c.id === "machine-knitting-101")
  const premiumCourses = courses.filter(c => c.isPremium)

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-100 pt-12 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 shadow-sm">
                <Flame className="h-7 w-7" />
              </span>
              <span className="text-sm font-black text-orange-600 uppercase tracking-widest">3 дня подряд</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-4">С возвращением, Мария!</h1>
            <p className="text-xl text-slate-500 font-medium max-w-xl">Продолжайте свой путь в мире машинного вязания. Вас ждут новые открытия.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4"
          >
            <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 flex items-center gap-5 min-w-[180px]">
              <div className="h-16 w-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <Clock className="h-8 w-8" />
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900">12<span className="text-lg text-slate-500 font-bold ml-1">ч</span></p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Изучено</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 flex items-center gap-5 min-w-[180px]">
              <div className="h-16 w-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900">2</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Сертификата</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24 mt-12">
        {/* Active Course (Lead Magnet) */}
        {myCourse && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative overflow-hidden rounded-[3rem] bg-slate-900 shadow-2xl shadow-slate-900/20 p-8 md:p-16 text-white group"
          >
            <div className="absolute right-0 top-0 bottom-0 w-2/3 opacity-40 bg-cover bg-center mix-blend-overlay transition-transform duration-1000 group-hover:scale-105"
                 style={{ backgroundImage: `url(${myCourse.image})`, WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }} />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
            
            <div className="relative z-20 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-xs font-black uppercase tracking-widest mb-8">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Ваш текущий курс
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{myCourse.title}</h2>
              <p className="text-slate-300 font-medium text-xl mb-10 leading-relaxed max-w-xl">
                {myCourse.description}
              </p>
              
              <div className="bg-white/5 backdrop-blur-md rounded-[2rem] p-8 mb-10 border border-white/10 max-w-md">
                <div className="flex justify-between text-sm font-bold mb-4">
                  <span className="text-slate-300">Прогресс курса</span>
                  <span className="text-white">{myCourse.progress}%</span>
                </div>
                <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${myCourse.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
                    className="h-full bg-indigo-500 rounded-full" 
                  />
                </div>
                <p className="text-xs text-slate-400 font-medium mt-4">Пройдено 3 из {myCourse.totalLessons} уроков</p>
              </div>

              <Button asChild className="h-16 px-10 rounded-2xl text-lg font-black bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-500/20 transition-transform active:scale-95">
                <Link href={`/courses/${myCourse.id}`}>
                  <PlayCircle className="w-6 h-6 mr-3" />
                  Продолжить обучение
                </Link>
              </Button>
            </div>
          </motion.div>
        )}

        {/* Catalog */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Каталог курсов</h2>
              <p className="text-lg text-slate-500 font-medium">Откройте для себя новые техники и направления</p>
            </div>
            <Button variant="ghost" className="text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl px-6 h-12">
              Все программы <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {premiumCourses.map((course, index) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/courses/${course.id}/promo`} className="block h-full">
                  <div className="h-full flex flex-col group bg-white rounded-[2.5rem] border border-slate-100 hover:border-indigo-100 hover:shadow-[0_20px_60px_rgb(99,102,241,0.08)] transition-all duration-500 overflow-hidden">
                    <div className="relative aspect-[4/3] overflow-hidden p-3">
                      <div className="absolute inset-3 rounded-3xl overflow-hidden">
                        <img 
                          src={course.image} 
                          alt={course.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                      </div>
                      <div className="absolute top-6 right-6">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md text-white border border-white/20">
                          <Lock className="w-5 h-5" />
                        </span>
                      </div>
                      <div className="absolute bottom-8 left-8 right-8">
                        <span className="inline-flex items-center rounded-xl bg-indigo-600 px-3 py-1.5 text-[10px] font-black text-white mb-3 shadow-sm uppercase tracking-widest">
                          PRO Доступ
                        </span>
                        <div className="flex items-center gap-4 text-white">
                          <div className="flex items-center gap-1.5 text-sm font-bold">
                            <Clock className="w-4 h-4 text-indigo-300" /> {course.totalLessons} уроков
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 p-8 pt-4 flex flex-col">
                      <h3 className="line-clamp-2 text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                      <p className="line-clamp-2 text-sm leading-relaxed font-medium text-slate-500 flex-1">{course.description}</p>
                      
                      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Стоимость</p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-slate-900">{course.price}</span>
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
