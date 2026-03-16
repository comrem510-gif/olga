import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Paperclip, Smile, Mic, X, Image as ImageIcon } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

interface ChatInputProps {
  onSend: (text: string) => void
}

const PREMIUM_STICKERS = [
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f31f/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f4af/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f929/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.gif",
  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f4ab/512.gif",
]

export function ChatInput({ onSend }: ChatInputProps) {
  const [text, setText] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [attachments, setAttachments] = useState<string[]>([])
  const [showStickers, setShowStickers] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const handleSend = () => {
    if (text.trim() || attachments.length > 0) {
      onSend(text || "Отправлен файл")
      setText("")
      setAttachments([])
      setShowStickers(false)
    }
  }

  const sendSticker = (url: string) => {
    onSend(`[Стикер: ${url}]`)
    setShowStickers(false)
  }

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false)
      if (timerRef.current) clearInterval(timerRef.current)
      setRecordingTime(0)
      onSend("Голосовое сообщение (0:12)")
    } else {
      setIsRecording(true)
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)
    }
  }

  const addAttachment = () => {
    if (attachments.length < 3) {
      setAttachments([...attachments, `file-${Date.now()}.jpg`])
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index))
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="relative p-4 bg-white/90 backdrop-blur-md border-t border-slate-200/50 flex flex-col gap-3">
      <AnimatePresence>
        {showStickers && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-full mb-4 right-4 w-72 bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-slate-100 p-4 z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-black text-slate-900">Премиум стикеры</h4>
              <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => setShowStickers(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1">
              {PREMIUM_STICKERS.map((url, i) => (
                <button 
                  key={i} 
                  onClick={() => sendSticker(url)}
                  className="aspect-square rounded-2xl hover:bg-slate-50 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 p-2"
                >
                  <img src={url} alt="Sticker" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex gap-3 overflow-x-auto pb-2"
          >
            {attachments.map((att, i) => (
              <div key={i} className="relative w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 group">
                <ImageIcon className="w-6 h-6 text-indigo-300" />
                <button 
                  onClick={() => removeAttachment(i)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <Button onClick={addAttachment} variant="ghost" size="icon" className="text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 shrink-0 rounded-full h-12 w-12">
          <Paperclip className="h-6 w-6" />
        </Button>
        
        <div className="flex-1 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/50 p-1.5 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all shadow-inner relative overflow-hidden">
          {isRecording ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex items-center justify-between px-4 h-10 bg-red-50/50 rounded-full border border-red-100"
            >
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="text-red-600 font-bold tracking-widest text-sm">{formatTime(recordingTime)}</span>
              </div>
              <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Запись</span>
            </motion.div>
          ) : (
            <>
              <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Написать сообщение..."
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-4 font-medium text-slate-900 placeholder:text-slate-400 h-10 text-[15px]"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowStickers(!showStickers)}
                className={`shrink-0 rounded-full h-10 w-10 transition-colors ${showStickers ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'}`}
              >
                <Smile className="h-6 w-6" />
              </Button>
            </>
          )}
        </div>

        {text.trim() || attachments.length > 0 ? (
          <Button 
            onClick={handleSend}
            size="icon" 
            className="bg-[#3390EC] hover:bg-[#2A7BCB] text-white shrink-0 h-12 w-12 rounded-full shadow-md transition-transform active:scale-95"
          >
            <Send className="h-5 w-5 ml-0.5" />
          </Button>
        ) : (
          <Button 
            onClick={toggleRecording}
            size="icon" 
            className={isRecording 
              ? "bg-red-500 hover:bg-red-600 text-white shrink-0 h-12 w-12 rounded-full shadow-md transition-transform active:scale-95"
              : "bg-slate-100 hover:bg-slate-200 text-slate-500 shrink-0 h-12 w-12 rounded-full transition-transform active:scale-95"}
          >
            {isRecording ? <Send className="h-5 w-5" /> : <Mic className="h-6 w-6" />}
          </Button>
        )}
      </div>
    </div>
  )
}
