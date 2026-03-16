"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Gift, Copy, CheckCircle2, Users, Coins, ArrowRight, Sparkles } from "lucide-react"

export default function ReferralPage() {
  const [copied, setCopied] = useState(false)
  const referralLink = "https://olgaknit.academy/ref/user123"

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-indigo-600/20 blur-[120px]" />
          <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-emerald-500/20 blur-[100px]" />
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold mb-8 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Партнерская программа</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight mb-6">
              Приглашай друзей <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                учись бесплатно
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium mb-12">
              Получай 1000 ₽ на бонусный счет за каждого друга, который купит любой курс. Друг получит скидку 10% на первую покупку.
            </p>

            <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-[2rem] flex flex-col sm:flex-row gap-4 items-center shadow-2xl">
              <div className="flex-1 bg-black/20 rounded-2xl px-6 py-4 w-full text-left overflow-hidden">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Твоя уникальная ссылка</p>
                <p className="text-white font-mono text-lg truncate">{referralLink}</p>
              </div>
              <Button 
                onClick={handleCopy}
                className={`h-16 px-8 rounded-2xl font-black text-lg w-full sm:w-auto transition-all ${copied ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-white text-slate-900 hover:bg-slate-100'}`}
              >
                {copied ? (
                  <><CheckCircle2 className="w-5 h-5 mr-2" /> Скопировано</>
                ) : (
                  <><Copy className="w-5 h-5 mr-2" /> Скопировать</>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-16 relative z-10">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="h-16 w-16 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Users className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Приглашено</p>
                  <p className="text-4xl font-black text-slate-900">12</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="h-16 w-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Coins className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Заработано</p>
                  <p className="text-4xl font-black text-slate-900">12 000 ₽</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="h-16 w-16 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
                  <Gift className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Доступно</p>
                  <p className="text-4xl font-black text-slate-900">4 500 ₽</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* How it works */}
        <div className="mb-20">
          <h2 className="text-3xl font-black text-slate-900 mb-10 text-center">Как это работает?</h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-slate-200 -z-10" />
            
            {[
              { step: "01", title: "Поделись ссылкой", desc: "Отправь свою уникальную ссылку друзьям или размести в соцсетях" },
              { step: "02", title: "Друг покупает курс", desc: "Друг переходит по ссылке и получает скидку 10% на любой курс" },
              { step: "03", title: "Получи бонус", desc: "Тебе начисляется 1000 ₽, которые можно потратить на обучение" }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-xl shadow-slate-900/20">
                  {item.step}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Referrals */}
        <div className="bg-white rounded-[3rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900">История приглашений</h2>
            <Button variant="ghost" className="font-bold text-indigo-600">Смотреть все <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </div>
          
          <div className="space-y-4">
            {[
              { name: "Анна Смирнова", date: "15 Марта 2026", status: "Купила курс", amount: "+1000 ₽" },
              { name: "Елена Иванова", date: "12 Марта 2026", status: "Регистрация", amount: "Ожидание" },
              { name: "Мария Петрова", date: "10 Марта 2026", status: "Купила курс", amount: "+1000 ₽" },
            ].map((ref, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-black text-lg">
                    {ref.name[0]}
                  </div>
                  <div>
                    <p className="font-black text-slate-900">{ref.name}</p>
                    <p className="text-sm font-medium text-slate-500">{ref.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black ${ref.amount.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {ref.amount}
                  </p>
                  <p className="text-sm font-medium text-slate-500">{ref.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
