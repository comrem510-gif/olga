import Link from "next/link"
import { BookOpen, LayoutDashboard, MessageSquare, Settings, Users, Award, FolderOpen, UserCircle, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar({ isOpen, close }: { isOpen: boolean, close: () => void }) {
  return (
    <aside className={cn(
      "fixed left-0 top-20 z-40 h-[calc(100vh-5rem)] w-72 border-r border-slate-200 bg-white transition-transform duration-300 ease-in-out shadow-[10px_0_30px_rgb(0,0,0,0.02)]",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="flex h-full flex-col overflow-y-auto py-8 px-6">
        <div className="mb-8 px-2">
          <p className="text-xs font-black tracking-widest text-slate-400 uppercase mb-4">Обучение</p>
          <nav className="space-y-2">
            <Link href="/" className="flex items-center gap-4 rounded-2xl bg-indigo-50 px-4 py-3.5 text-indigo-600 font-bold transition-colors shadow-sm">
              <LayoutDashboard className="h-5 w-5" />
              <span className="text-sm">Дашборд</span>
            </Link>
            <Link href="/" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm">Каталог курсов</span>
            </Link>
            <Link href="#" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <FolderOpen className="h-5 w-5" />
              <span className="text-sm">Домашние задания</span>
            </Link>
          </nav>
        </div>
        
        <div className="mb-8 px-2">
          <p className="text-xs font-black tracking-widest text-slate-400 uppercase mb-4">Общение</p>
          <nav className="space-y-2">
            <Link href="#" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm">Сообщения</span>
              <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white shadow-sm">3</span>
            </Link>
            <Link href="#" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <Users className="h-5 w-5" />
              <span className="text-sm">Моя группа</span>
            </Link>
          </nav>
        </div>

        <div className="mb-8 px-2">
          <p className="text-xs font-black tracking-widest text-slate-400 uppercase mb-4">Управление</p>
          <nav className="space-y-2">
            <Link href="/curator" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm">Кабинет куратора</span>
            </Link>
            <Link href="/profile" className="flex items-center gap-4 rounded-2xl px-4 py-3.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold transition-colors">
              <UserCircle className="h-5 w-5" />
              <span className="text-sm">Профиль</span>
            </Link>
          </nav>
        </div>

        <div className="mt-auto px-2 pt-6">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white mb-6 shadow-xl shadow-indigo-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <Award className="h-8 w-8 mb-3 opacity-90" />
            <h4 className="font-black text-lg mb-1">PRO Доступ</h4>
            <p className="text-xs text-indigo-100 mb-4 font-medium leading-relaxed">Получите доступ ко всем мастер-классам</p>
            <button className="w-full rounded-xl bg-white px-4 py-2.5 text-sm font-black text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm">
              Улучшить
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
