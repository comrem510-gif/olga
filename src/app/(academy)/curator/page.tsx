"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { 
  CheckCircle2, XCircle, MessageSquare, Clock, FileText, 
  Search, TrendingUp, Users, DollarSign, Send, Paperclip, Smile
} from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { revenueData, studentsCRM, curatorChats, initialHomeworks } from "@/mock/admin"
import { cn } from "@/lib/utils"

export default function CuratorDashboard() {
  const [homeworks, setHomeworks] = useState(initialHomeworks)
  const [activeChatId, setActiveChatId] = useState(curatorChats[0].id)
  const [chatInput, setChatInput] = useState("")

  const activeChat = curatorChats.find(c => c.id === activeChatId)

  const handleApprove = (id: string) => {
    setHomeworks(homeworks.map(hw => hw.id === id ? { ...hw, status: "approved" } : hw))
  }

  const handleReject = (id: string) => {
    setHomeworks(homeworks.map(hw => hw.id === id ? { ...hw, status: "rejected" } : hw))
  }

  return (
    <div className="p-6 md:p-12 max-w-[1600px] mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">Панель управления</h1>
          <p className="text-lg text-slate-500 mt-3 font-medium">CRM, аналитика, проверка ДЗ и единый чат.</p>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 h-auto mb-8 flex flex-wrap gap-2">
          <TabsTrigger value="dashboard" className="rounded-xl px-6 py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Аналитика</TabsTrigger>
          <TabsTrigger value="crm" className="rounded-xl px-6 py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Студенты (CRM)</TabsTrigger>
          <TabsTrigger value="homework" className="rounded-xl px-6 py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600">Домашние задания</TabsTrigger>
          <TabsTrigger value="chats" className="rounded-xl px-6 py-3 text-sm font-bold data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-600 flex gap-2">
            Единый чат <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full">3</span>
          </TabsTrigger>
        </TabsList>

        {/* 1. DASHBOARD TAB */}
        <TabsContent value="dashboard" className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <DollarSign className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Выручка (Март)</p>
                  <p className="text-3xl font-black text-slate-900 mt-1">680K ₽</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Users className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Активные студенты</p>
                  <p className="text-3xl font-black text-slate-900 mt-1">1,248</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600">
                  <Clock className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Ожидают проверки</p>
                  <p className="text-3xl font-black text-slate-900 mt-1">12</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Конверсия в PRO</p>
                  <p className="text-3xl font-black text-slate-900 mt-1">14.2%</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <Card className="lg:col-span-2 rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-2xl font-black">Динамика выручки</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }} tickFormatter={(val) => `${val / 1000}k`} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontWeight: 700 }}
                      formatter={(value: any) => [`${Number(value).toLocaleString()} ₽`, 'Выручка']}
                    />
                    <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorTotal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-black">Популярные курсы</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  {[
                    { title: "Машинное вязание PRO", students: 452, trend: "+12%" },
                    { title: "Основы конструирования", students: 318, trend: "+8%" },
                    { title: "Вязание на 2 фонтурах", students: 204, trend: "+15%" }
                  ].map((course, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{course.title}</p>
                        <p className="text-sm font-medium text-slate-500">{course.students} студентов</p>
                      </div>
                      <div className="text-sm font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                        {course.trend}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-black">Последние события</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  {[
                    { text: "Новая оплата: Машинное вязание PRO", time: "10 мин назад", type: "payment" },
                    { text: "Анна С. сдала домашнее задание", time: "1 час назад", type: "homework" },
                    { text: "Новый отзыв о курсе 5 звезд", time: "2 часа назад", type: "review" }
                  ].map((event, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className={cn(
                        "w-2 h-2 rounded-full mt-2 shrink-0",
                        event.type === "payment" ? "bg-emerald-500" :
                        event.type === "homework" ? "bg-indigo-500" : "bg-orange-500"
                      )} />
                      <div>
                        <p className="font-bold text-slate-900 text-sm leading-snug">{event.text}</p>
                        <p className="text-xs font-medium text-slate-400 mt-1">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 2. CRM TAB */}
        <TabsContent value="crm">
          <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
              <Search className="w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Поиск по имени, email или курсу..." 
                className="flex-1 bg-transparent border-none outline-none font-medium text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase tracking-widest bg-white">
                    <th className="p-6 font-bold">Студент</th>
                    <th className="p-6 font-bold">Курс</th>
                    <th className="p-6 font-bold">Тариф</th>
                    <th className="p-6 font-bold">Прогресс</th>
                    <th className="p-6 font-bold">Статус</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {studentsCRM.map((student) => (
                    <tr key={student.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={student.avatar} />
                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-black text-slate-900">{student.name}</p>
                            <p className="text-xs font-medium text-slate-500">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6 font-bold text-slate-700">{student.course}</td>
                      <td className="p-6">
                        <span className={cn(
                          "px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest",
                          student.plan === "PRO" ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-600"
                        )}>
                          {student.plan}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${student.progress}%` }} />
                          </div>
                          <span className="text-xs font-bold text-slate-500">{student.progress}%</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col">
                          <span className={cn(
                            "text-sm font-bold flex items-center gap-2",
                            student.status === "active" ? "text-emerald-600" : 
                            student.status === "sleeping" ? "text-orange-500" : "text-indigo-600"
                          )}>
                            <span className={cn(
                              "w-2 h-2 rounded-full",
                              student.status === "active" ? "bg-emerald-500" : 
                              student.status === "sleeping" ? "bg-orange-500" : "bg-indigo-500"
                            )} />
                            {student.status === "active" ? "Активен" : 
                             student.status === "sleeping" ? "Спит" : "Завершил"}
                          </span>
                          <span className="text-xs text-slate-400 font-medium mt-1">{student.lastActive}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* 3. HOMEWORK TAB */}
        <TabsContent value="homework">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {homeworks.map((hw) => (
              <Card key={hw.id} className="overflow-hidden flex flex-col group hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 border-transparent bg-white rounded-[2.5rem]">
                <div className="relative aspect-[4/3] overflow-hidden p-3">
                  <div className="absolute inset-3 rounded-3xl overflow-hidden">
                    <img src={hw.image} alt="Homework" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="absolute top-6 right-6">
                    {hw.status === 'pending' ? (
                      <span className="inline-flex items-center rounded-xl bg-orange-500 px-3 py-1.5 text-[10px] font-black text-white shadow-sm uppercase tracking-widest">Ожидает</span>
                    ) : hw.status === 'approved' ? (
                      <span className="inline-flex items-center rounded-xl bg-emerald-500 px-3 py-1.5 text-[10px] font-black text-white shadow-sm uppercase tracking-widest">Принято</span>
                    ) : (
                      <span className="inline-flex items-center rounded-xl bg-red-500 px-3 py-1.5 text-[10px] font-black text-white shadow-sm uppercase tracking-widest">Отклонено</span>
                    )}
                  </div>
                </div>
                <CardHeader className="pt-4 pb-2 px-8">
                  <CardTitle className="line-clamp-1 text-xl font-black">{hw.studentName}</CardTitle>
                  <div className="flex items-center gap-2 mt-3 text-sm font-medium text-slate-500">
                    <FileText className="w-4 h-4" />
                    <span className="line-clamp-1">{hw.course}</span>
                  </div>
                  <p className="text-sm font-bold text-indigo-600 mt-1">{hw.lesson}</p>
                </CardHeader>
                <CardContent className="flex-1 px-8 py-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <Clock className="w-4 h-4" />
                    {hw.date}
                  </div>
                </CardContent>
                <div className="px-8 pb-8 pt-0 flex gap-3">
                  {hw.status === 'pending' ? (
                    <>
                      <Button onClick={() => handleApprove(hw.id)} className="flex-1 h-12 rounded-2xl text-sm font-black bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                        <CheckCircle2 className="w-5 h-5 mr-2" /> Принять
                      </Button>
                      <Button onClick={() => handleReject(hw.id)} className="flex-1 h-12 rounded-2xl text-sm font-black bg-red-100 text-red-700 hover:bg-red-200">
                        <XCircle className="w-5 h-5 mr-2" /> Отклонить
                      </Button>
                    </>
                  ) : (
                    <Button className="w-full h-12 rounded-2xl text-sm font-black bg-slate-100 text-slate-900 hover:bg-slate-200">
                      <MessageSquare className="w-5 h-5 mr-2" /> Написать отзыв
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 4. CHATS TAB (UNIFIED INBOX) */}
        <TabsContent value="chats">
          <div className="flex h-[750px] bg-[#E4EFE9] rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden relative">
            {/* Telegram-like Pattern Background */}
            <div 
              className="absolute inset-0 z-0 opacity-50 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23748A96' fill-opacity='0.12'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '100px 100px'
              }}
            />

            {/* Left Sidebar - Chat List */}
            <div className="w-1/3 border-r border-slate-200/50 bg-white/95 backdrop-blur-xl flex flex-col z-10">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-xl font-black text-slate-900 mb-4">Сообщения</h3>
                <div className="flex items-center gap-3 bg-slate-100 rounded-2xl border border-transparent p-2 focus-within:border-indigo-500 focus-within:bg-white transition-all shadow-inner">
                  <Search className="w-5 h-5 text-slate-400 ml-2" />
                  <input type="text" placeholder="Поиск студента..." className="flex-1 bg-transparent border-none outline-none font-medium text-sm" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {curatorChats.map(chat => (
                  <button 
                    key={chat.id} 
                    onClick={() => setActiveChatId(chat.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-2xl transition-all flex gap-4 items-start",
                      activeChatId === chat.id ? "bg-[#3390EC] text-white shadow-lg shadow-[#3390EC]/30" : "hover:bg-slate-50 text-slate-900"
                    )}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-12 w-12 border-2 border-white/20">
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback>{chat.studentName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {chat.unread > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-black text-white ring-2 ring-white">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-black truncate">{chat.studentName}</h4>
                        <span className={cn("text-xs font-bold", activeChatId === chat.id ? "text-white/80" : "text-slate-400")}>{chat.time}</span>
                      </div>
                      <p className={cn("text-xs font-bold uppercase tracking-widest mb-2", activeChatId === chat.id ? "text-white/80" : "text-[#3390EC]")}>
                        {chat.course}
                      </p>
                      <p className={cn("text-sm truncate font-medium", activeChatId === chat.id ? "text-white/90" : "text-slate-500")}>
                        {chat.lastMessage}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Area - Active Chat */}
            {activeChat ? (
              <div className="flex-1 flex flex-col z-10">
                <div className="p-4 px-6 border-b border-slate-200/50 bg-white/95 backdrop-blur-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 shadow-sm">
                      <AvatarImage src={activeChat.avatar} />
                      <AvatarFallback>{activeChat.studentName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 tracking-tight">{activeChat.studentName}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[13px] font-bold text-[#3390EC]">{activeChat.course}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-xl font-bold border-slate-200 hover:bg-slate-50">Профиль студента</Button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                  <div className="flex justify-center mb-6">
                    <span className="bg-black/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      Сегодня
                    </span>
                  </div>
                  {activeChat.messages.map(msg => (
                    <div key={msg.id} className={cn("flex gap-3 w-full", msg.sender === "curator" ? "justify-end" : "justify-start")}>
                      {msg.sender !== "curator" && (
                        <Avatar className="h-10 w-10 shrink-0 mt-auto mb-1">
                          <AvatarImage src={activeChat.avatar} />
                        </Avatar>
                      )}
                      
                      <div className={cn(
                        "relative max-w-[75%] px-4 py-2.5 text-[15px] leading-relaxed shadow-sm",
                        msg.sender === "curator" ? "bg-[#EEFFDE] text-slate-900 rounded-2xl rounded-br-sm" : "bg-white text-slate-900 rounded-2xl rounded-bl-sm"
                      )}>
                        {/* Tail SVG */}
                        {msg.sender === "curator" ? (
                          <svg viewBox="0 0 11 20" width="11" height="20" className="absolute -right-2 bottom-0 text-[#EEFFDE] fill-current">
                            <path d="M-0.000100613 19.9995C-0.000100613 19.9995 3.4999 19.9995 5.4999 18.4995C7.4999 16.9995 10.9999 10.9995 10.9999 10.9995C10.9999 10.9995 10.9999 18.9995 10.9999 19.9995C10.9999 20.9995 -0.000100613 19.9995 -0.000100613 19.9995Z" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 11 20" width="11" height="20" className="absolute -left-2 bottom-0 text-white fill-current">
                            <path d="M11.0001 19.9995C11.0001 19.9995 7.5001 19.9995 5.5001 18.4995C3.5001 16.9995 0.000100613 10.9995 0.000100613 10.9995C0.000100613 10.9995 0.000100613 18.9995 0.000100613 19.9995C0.000100613 20.9995 11.0001 19.9995 11.0001 19.9995Z" />
                          </svg>
                        )}

                        <div className="flex flex-wrap items-end gap-2">
                          <span className="break-words min-w-0">{msg.text}</span>
                          <div className="flex items-center gap-1 ml-auto shrink-0 float-right mt-1">
                            <span className={cn("text-[11px] font-medium", msg.sender === "curator" ? "text-[#4FA861]" : "text-slate-400")}>
                              {msg.time}
                            </span>
                            {msg.sender === "curator" && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#4FA861]" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-white/95 backdrop-blur-xl border-t border-slate-200/50">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-[#3390EC] hover:bg-[#3390EC]/10 shrink-0 rounded-full h-12 w-12">
                      <Paperclip className="h-6 w-6" />
                    </Button>
                    
                    <div className="flex-1 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/50 p-1.5 focus-within:ring-2 focus-within:ring-[#3390EC] focus-within:border-transparent transition-all shadow-inner relative overflow-hidden">
                      <Input
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Написать сообщение..."
                        className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-4 font-medium text-slate-900 placeholder:text-slate-400 h-10 text-[15px]"
                      />
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-[#3390EC] hover:bg-[#3390EC]/10 shrink-0 rounded-full h-10 w-10">
                        <Smile className="h-6 w-6" />
                      </Button>
                    </div>

                    <Button size="icon" className="bg-[#3390EC] hover:bg-[#2A7BCB] text-white shrink-0 h-12 w-12 rounded-full shadow-md transition-transform active:scale-95">
                      <Send className="h-5 w-5 ml-0.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400 font-bold z-10 bg-white/50 backdrop-blur-sm">
                <div className="bg-white/80 px-6 py-3 rounded-full shadow-sm border border-slate-100">
                  Выберите чат для просмотра
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
