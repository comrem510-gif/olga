import { useState, useRef, useEffect } from "react"
import { ChatMessage } from "./ChatMessage"
import { ChatInput } from "./ChatInput"
import { Message, messages as initialMessages } from "@/mock/messages"
import { format } from "date-fns"
import { motion, AnimatePresence } from "motion/react"
import { Users } from "lucide-react"

export function ChatPanel() {
  const [chatMessages, setChatMessages] = useState<Message[]>(initialMessages)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages])

  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      courseId: "machine-knitting-101",
      userId: "user-me",
      userName: "Вы",
      avatar: "https://picsum.photos/seed/user/100/100",
      text,
      timestamp: format(new Date(), "HH:mm"),
      isCurator: false,
    }
    setChatMessages([...chatMessages, newMessage])
  }

  return (
    <div className="flex flex-col h-full bg-[#E4EFE9] rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden relative">
      {/* Telegram-like Pattern Background */}
      <div 
        className="absolute inset-0 z-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23748A96' fill-opacity='0.12'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}
      />

      <div className="p-4 px-6 border-b border-slate-200/50 bg-white/95 backdrop-blur-xl sticky top-0 z-20 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md border border-indigo-100">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Чат группы: Машинное вязание</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[13px] font-bold text-indigo-500">124 участника</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="text-[13px] font-medium text-slate-500">12 онлайн</span>
            </div>
          </div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth relative z-10"
      >
        <div className="flex justify-center mb-6">
          <span className="bg-black/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            Сегодня
          </span>
        </div>
        <AnimatePresence initial={false}>
          {chatMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
            >
              <ChatMessage message={msg} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  )
}
