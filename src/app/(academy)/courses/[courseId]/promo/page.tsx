"use client"

import Link from "next/link"
import { courses } from "@/mock/courses"
import { Button } from "@/components/ui/button"
import { CheckCircle2, PlayCircle, Clock, Award, Shield, ArrowLeft, Star, Users, Sparkles, Zap, Video, MessageCircle } from "lucide-react"
import { motion } from "motion/react"
import { use } from "react"

export default function CoursePromoPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const course = courses.find((c) => c.id === courseId)

  if (!course) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold text-xl">Курс не найден</div>
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] selection:bg-indigo-500/30">
      {/* Hero Section - Dark Luxury */}
      <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img src={course.image} alt={course.title} className="w-full h-full object-cover scale-105 blur-sm opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#0A0A0A]/80 to-[#0A0A0A] z-20" />
          
          {/* Glowing Orbs */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] z-20 mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] z-20 mix-blend-screen" />
        </div>
        
        <div className="relative z-30 max-w-7xl mx-auto px-6 w-full pt-32 pb-20">
          <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white font-bold mb-12 transition-colors group">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Назад в каталог
          </Link>
          
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-black text-white uppercase tracking-[0.2em] mb-8 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Premium Доступ
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
                {course.title}
              </h1>
              
              <p className="text-xl md:text-2xl text-white/60 font-medium mb-12 max-w-2xl leading-relaxed">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-8 text-sm font-bold text-white/80">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Clock className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-lg">{course.totalLessons}</span>
                    <span className="text-white/40 text-xs uppercase tracking-widest">Уроков</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Users className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-lg">1.2k+</span>
                    <span className="text-white/40 text-xs uppercase tracking-widest">Студентов</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                    <Star className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-lg">4.9</span>
                    <span className="text-white/40 text-xs uppercase tracking-widest">Рейтинг</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Image/Video Preview */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative perspective-1000 hidden lg:block"
            >
              <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(79,70,229,0.2)] aspect-[4/5] group">
                <img src={course.image} alt="Preview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 cursor-pointer hover:bg-white/20 hover:scale-110 transition-all">
                    <PlayCircle className="w-10 h-10 text-white ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section - Clean Utility */}
      <div className="bg-white rounded-t-[3rem] md:rounded-t-[5rem] relative z-40 -mt-10 pt-24 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_400px] gap-16">
          
          {/* Left Column - Content */}
          <div className="space-y-24">
            
            {/* Bento Grid Features */}
            <section>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Что внутри курса</h2>
                <p className="text-xl text-slate-500 font-medium">Всё необходимое для достижения результата</p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Video className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">HD Видеоуроки</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">Высокое качество видео с возможностью просмотра с любого устройства в любое время.</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                  className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">Чат с куратором</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">Личная поддержка, проверка домашних заданий и ответы на все ваши вопросы.</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                  className="bg-slate-900 text-white rounded-[2.5rem] p-8 border border-slate-800 hover:shadow-xl hover:shadow-slate-900/50 transition-all group md:col-span-2 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
                  <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10">
                        <Award className="w-7 h-7" />
                      </div>
                      <h3 className="text-2xl font-black mb-3">Именной сертификат</h3>
                      <p className="text-white/60 font-medium leading-relaxed max-w-md">После успешного прохождения всех модулей и сдачи домашних заданий вы получите официальный сертификат.</p>
                    </div>
                    <div className="w-full md:w-1/3 aspect-[4/3] bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center">
                      <Award className="w-16 h-16 text-white/20" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Программа обучения</h2>
                <p className="text-xl text-slate-500 font-medium">От основ до профессиональных техник</p>
              </motion.div>

              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i, index) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                    className="group flex items-center gap-6 p-6 rounded-[2rem] bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-[0_8px_30px_rgb(99,102,241,0.08)] transition-all cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center font-black text-xl shrink-0 transition-colors duration-300">
                      0{i}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">Модуль {i}</h4>
                      <p className="text-slate-500 font-medium">Теория, практика и домашнее задание</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                      <PlayCircle className="w-6 h-6 ml-0.5" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Sticky Checkout */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
              className="sticky top-32 bg-white rounded-[3rem] p-8 border border-slate-100 shadow-[0_20px_60px_rgb(0,0,0,0.06)]"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-black uppercase tracking-widest mb-6">
                <Zap className="w-4 h-4" />
                Места ограничены
              </div>

              <h3 className="text-3xl font-black text-slate-900 mb-2">Доступ к курсу</h3>
              <p className="text-slate-500 font-medium mb-8">Начните обучение прямо сейчас</p>
              
              <div className="space-y-4 mb-8">
                <div className="relative p-6 rounded-[2rem] bg-indigo-600 text-white overflow-hidden cursor-pointer group shadow-xl shadow-indigo-200">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2">Полная оплата</p>
                      <p className="text-4xl font-black">{course.price}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full border-[6px] border-white bg-indigo-600 shadow-inner"></div>
                  </div>
                </div>
                
                {course.installmentPrice && (
                  <div className="p-6 rounded-[2rem] border-2 border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">В рассрочку</p>
                        <p className="text-3xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{course.installmentPrice}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full border-2 border-slate-200 group-hover:border-indigo-300 transition-colors"></div>
                    </div>
                  </div>
                )}
              </div>

              <Button className="w-full h-16 rounded-2xl text-lg font-black bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-900/20 mb-6 transition-transform active:scale-95">
                Оформить заказ
              </Button>
              
              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-widest">
                <Shield className="w-4 h-4" />
                Безопасная оплата
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
