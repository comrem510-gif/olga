import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, CreditCard, Award, Bell, Shield, LogOut } from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <div className="flex items-center gap-6">
          <Avatar className="h-24 w-24 border-4 border-indigo-50 shadow-xl">
            <AvatarImage src="https://picsum.photos/seed/user/200/200" />
            <AvatarFallback className="text-2xl font-black">МИ</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Мария Иванова</h1>
            <p className="text-slate-500 font-medium mt-1">maria.ivanova@example.com</p>
            <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-black uppercase tracking-widest">
              <Award className="w-4 h-4" />
              Студент PRO
            </div>
          </div>
        </div>
        <Button variant="outline" className="rounded-2xl h-12 px-6 font-black">
          Редактировать профиль
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <CardContent className="p-4 space-y-2">
              <Button variant="ghost" className="w-full justify-start h-14 rounded-2xl font-bold text-indigo-600 bg-indigo-50">
                <Settings className="w-5 h-5 mr-4" />
                Основные настройки
              </Button>
              <Button variant="ghost" className="w-full justify-start h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-50">
                <CreditCard className="w-5 h-5 mr-4" />
                Оплата и подписки
              </Button>
              <Button variant="ghost" className="w-full justify-start h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-50">
                <Bell className="w-5 h-5 mr-4" />
                Уведомления
              </Button>
              <Button variant="ghost" className="w-full justify-start h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-50">
                <Shield className="w-5 h-5 mr-4" />
                Безопасность
              </Button>
              <div className="h-px bg-slate-100 my-4 mx-4" />
              <Button variant="ghost" className="w-full justify-start h-14 rounded-2xl font-bold text-red-600 hover:bg-red-50">
                <LogOut className="w-5 h-5 mr-4" />
                Выйти
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-2xl font-black">Личные данные</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Имя</label>
                  <input type="text" defaultValue="Мария" className="w-full h-14 px-4 rounded-2xl bg-slate-50 border border-slate-200 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Фамилия</label>
                  <input type="text" defaultValue="Иванова" className="w-full h-14 px-4 rounded-2xl bg-slate-50 border border-slate-200 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email</label>
                <input type="email" defaultValue="maria.ivanova@example.com" className="w-full h-14 px-4 rounded-2xl bg-slate-50 border border-slate-200 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
              </div>
              <Button className="h-14 px-8 rounded-2xl font-black shadow-lg shadow-indigo-200/50">
                Сохранить изменения
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-white">
              <h3 className="text-2xl font-black mb-2">PRO Подписка активна</h3>
              <p className="text-indigo-100 font-medium">Следующий платеж 12 апреля 2026</p>
            </div>
            <CardContent className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <p className="font-black text-slate-900">Mastercard •••• 4242</p>
                  <p className="text-sm font-medium text-slate-500">Основной способ оплаты</p>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl font-bold">Изменить</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
