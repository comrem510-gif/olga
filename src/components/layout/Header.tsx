import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bell, Search, Menu, Gift } from "lucide-react"

export function Header({ toggleSidebar }: { toggleSidebar: () => void }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex h-20 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl">
            <Menu className="h-6 w-6" />
          </Button>
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-tighter text-slate-900">
              OLGAKNIT<span className="text-indigo-600">-ACADEMY</span>
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden md:flex items-center gap-6 mr-4">
            <Link href="/referral" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
              <Gift className="w-4 h-4 text-emerald-500" />
              Партнерам
            </Link>
          </div>
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-4 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Поиск курсов..." 
              className="h-12 w-72 rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>
          <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative h-12 w-12">
            <Bell className="h-6 w-6" />
            <span className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
          </Button>
          <Button asChild variant="ghost" className="rounded-2xl h-12 px-6 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-black">
            <Link href="/login">
              Войти
            </Link>
          </Button>
          <Link href="/profile">
            <Avatar className="h-12 w-12 border-2 border-white shadow-md cursor-pointer hover:scale-105 transition-transform">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback>МС</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  )
}
