import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block">
            <span className="text-3xl font-black tracking-tighter text-slate-900">
              OLGAKNIT<span className="text-indigo-600">-ACADEMY</span>
            </span>
          </Link>
          <p className="text-slate-500 font-medium mt-3">Войдите, чтобы продолжить обучение</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[3rem] shadow-[0_20px_60px_rgb(0,0,0,0.05)] border border-white">
          <div className="space-y-4">
            {/* Telegram Login Button */}
            <Button asChild className="w-full h-14 rounded-2xl bg-[#2AABEE] hover:bg-[#229ED9] text-white font-black shadow-lg shadow-[#2AABEE]/30 group relative overflow-hidden">
              <Link href="/">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                <span className="relative flex items-center justify-center gap-3">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                  Войти через Telegram
                </span>
              </Link>
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                <span className="bg-white px-4 text-slate-400">Или</span>
              </div>
            </div>

            {/* Yandex Login Button */}
            <Button asChild variant="outline" className="w-full h-14 rounded-2xl border-2 border-slate-100 bg-white hover:bg-slate-50 text-slate-900 font-bold">
              <Link href="/">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FFCC00] flex items-center justify-center text-black font-black text-sm">Я</div>
                  Войти через Яндекс
                </div>
              </Link>
            </Button>

            {/* Google Login Button */}
            <Button asChild variant="outline" className="w-full h-14 rounded-2xl border-2 border-slate-100 bg-white hover:bg-slate-50 text-slate-900 font-bold">
              <Link href="/">
                <div className="flex items-center justify-center gap-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Войти через Google
                </div>
              </Link>
            </Button>
          </div>

          <p className="text-center text-xs text-slate-400 font-medium mt-8">
            Продолжая, вы соглашаетесь с <a href="#" className="text-indigo-600 hover:underline">Условиями использования</a> и <a href="#" className="text-indigo-600 hover:underline">Политикой конфиденциальности</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
