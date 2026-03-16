import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle2, Lock, CreditCard, Sparkles } from "lucide-react"

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PaywallModal({ isOpen, onClose }: PaywallModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-0 bg-white">
        <div className="flex flex-col md:flex-row">
          {/* Left side - Visuals */}
          <div className="bg-indigo-600 p-8 md:w-2/5 flex flex-col justify-between relative overflow-hidden text-white">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/pattern/400/600')] opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black leading-tight mb-2">Откройте полный доступ</h3>
              <p className="text-indigo-100 font-medium text-sm leading-relaxed">
                Вы прошли бесплатную часть. Чтобы продолжить обучение и получить сертификат, приобретите полный курс.
              </p>
            </div>
            
            <div className="relative z-10 mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold">50 подробных видеоуроков</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold">Проверка домашних заданий</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold">Закрытый чат с куратором</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold">Именной сертификат</span>
              </div>
            </div>
          </div>

          {/* Right side - Pricing */}
          <div className="p-8 md:w-3/5 bg-white">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-black text-slate-900">Выберите тариф</DialogTitle>
              <DialogDescription className="text-slate-500 font-medium">
                Инвестируйте в свои навыки машинного вязания.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Installment Option */}
              <label className="flex items-start gap-4 p-5 rounded-2xl border-2 border-indigo-600 bg-indigo-50/50 cursor-pointer relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl">
                  Популярно
                </div>
                <input type="radio" name="payment" className="mt-1 w-5 h-5 text-indigo-600 border-slate-300 focus:ring-indigo-600" defaultChecked />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-slate-900 text-lg">В рассрочку</span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium mb-2">Без переплат, от Тинькофф или Долями</p>
                  <p className="text-2xl font-black text-indigo-600">от 2 083 ₽<span className="text-sm text-slate-400 font-bold"> / мес</span></p>
                </div>
              </label>

              {/* Full Payment Option */}
              <label className="flex items-start gap-4 p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer">
                <input type="radio" name="payment" className="mt-1 w-5 h-5 text-indigo-600 border-slate-300 focus:ring-indigo-600" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-slate-900 text-lg">Полная оплата</span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium mb-2">Единоразовый платеж за весь курс</p>
                  <p className="text-2xl font-black text-slate-900">25 000 ₽</p>
                </div>
              </label>
            </div>

            <div className="mt-8">
              <Button className="w-full h-14 rounded-2xl text-base font-black shadow-lg shadow-indigo-200/50 bg-indigo-600 hover:bg-indigo-700 text-white group">
                <CreditCard className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                Перейти к оплате
              </Button>
              <p className="text-center text-xs text-slate-400 font-medium mt-4">
                Нажимая кнопку, вы соглашаетесь с офертой и политикой конфиденциальности.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
