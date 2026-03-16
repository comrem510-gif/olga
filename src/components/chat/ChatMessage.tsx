import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Message } from "@/mock/messages"
import { Check, CheckCheck } from "lucide-react"

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isMe = message.userId === "user-me"

  const isSticker = message.text.startsWith("[Стикер: ") && message.text.endsWith("]")

  return (
    <div className={cn("flex gap-3 w-full", isMe ? "justify-end" : "justify-start")}>
      {!isMe && (
        <Avatar className="h-10 w-10 shrink-0 mt-auto mb-1">
          <AvatarImage src={message.avatar} />
          <AvatarFallback>{message.userName[0]}</AvatarFallback>
        </Avatar>
      )}
      
      <div className={cn(
        "relative max-w-[75%] px-4 py-2.5 text-[15px] leading-relaxed",
        isSticker ? "bg-transparent shadow-none p-0" : "shadow-sm",
        !isSticker && isMe ? "bg-[#EEFFDE] text-slate-900 rounded-2xl rounded-br-sm" : "",
        !isSticker && !isMe ? "bg-white text-slate-900 rounded-2xl rounded-bl-sm" : ""
      )}>
        {/* Tail SVG */}
        {!isSticker && isMe ? (
          <svg viewBox="0 0 11 20" width="11" height="20" className="absolute -right-2 bottom-0 text-[#EEFFDE] fill-current">
            <path d="M-0.000100613 19.9995C-0.000100613 19.9995 3.4999 19.9995 5.4999 18.4995C7.4999 16.9995 10.9999 10.9995 10.9999 10.9995C10.9999 10.9995 10.9999 18.9995 10.9999 19.9995C10.9999 20.9995 -0.000100613 19.9995 -0.000100613 19.9995Z" />
          </svg>
        ) : !isSticker && !isMe ? (
          <svg viewBox="0 0 11 20" width="11" height="20" className="absolute -left-2 bottom-0 text-white fill-current">
            <path d="M11.0001 19.9995C11.0001 19.9995 7.5001 19.9995 5.5001 18.4995C3.5001 16.9995 0.000100613 10.9995 0.000100613 10.9995C0.000100613 10.9995 0.000100613 18.9995 0.000100613 19.9995C0.000100613 20.9995 11.0001 19.9995 11.0001 19.9995Z" />
          </svg>
        ) : null}

        {!isMe && !isSticker && (
          <div className="flex items-center gap-2 mb-1">
            <span className={cn("text-[13px] font-bold", message.isCurator ? "text-[#3390EC]" : "text-[#E85D75]")}>
              {message.userName}
            </span>
            {message.isCurator && (
              <span className="rounded bg-[#3390EC]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#3390EC] uppercase tracking-wider">
                Куратор
              </span>
            )}
          </div>
        )}
        
        <div className="flex flex-wrap items-end gap-2">
          {isSticker ? (
            <img 
              src={message.text.slice(9, -1)} 
              alt="Sticker" 
              className="w-32 h-32 object-contain drop-shadow-md"
            />
          ) : (
            <span className="break-words min-w-0">{message.text}</span>
          )}
          <div className={cn("flex items-center gap-1 ml-auto shrink-0 float-right mt-1", isSticker ? "bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm" : "")}>
            <span className={cn("text-[11px] font-medium", isSticker ? "text-white" : isMe ? "text-[#4FA861]" : "text-slate-400")}>
              {message.timestamp}
            </span>
            {isMe && (
              <CheckCheck className={cn("w-4 h-4", isSticker ? "text-white" : "text-[#4FA861]")} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
