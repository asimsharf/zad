import React from 'react';
import { LayoutDashboard, BookOpen, Package, ShoppingCart, CreditCard, Store, Bell, HelpCircle, Search, TrendingUp, AlertTriangle, Users, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';

export function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background-light">
      {/* Sidebar (Right Oriented for RTL) */}
      <aside className="w-72 bg-white border-l border-slate-200 flex flex-col h-screen sticky top-0" dir="rtl">
        <div className="p-6 flex items-center gap-3 border-b border-slate-200">
          <div className="size-10 bg-primary flex items-center justify-center rounded-lg shadow-sm">
            <Store className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Zad Admin</h1>
            <p className="text-xs text-slate-500">B2B Sudan Commerce</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarLink icon={<LayoutDashboard className="size-5" />} label="لوحة التحكم" active />
          <SidebarLink icon={<BookOpen className="size-5" />} label="الكتالوج" />
          <SidebarLink icon={<Package className="size-5" />} label="المخزون" />
          <SidebarLink icon={<ShoppingCart className="size-5" />} label="الطلبات" />
          <SidebarLink icon={<CreditCard className="size-5" />} label="إدارة الائتمان" />
          <SidebarLink icon={<Store className="size-5" />} label="المحلات" />
        </nav>
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-100">
            <img 
              className="size-10 rounded-full border-2 border-primary" 
              src="https://picsum.photos/seed/admin/100/100" 
              alt="Admin"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">أحمد محمد</p>
              <p className="text-xs text-slate-500 truncate">مدير النظام</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto" dir="rtl">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
              <input 
                type="text" 
                placeholder="بحث في الطلبات، المحلات، أو المنتجات..." 
                className="w-full pr-10 pl-4 py-2 rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 relative">
              <Bell className="size-5" />
              <span className="absolute top-1.5 left-1.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-600">
              <HelpCircle className="size-5" />
            </button>
          </div>
        </header>

        {/* View Content */}
        <div className="p-8 space-y-8">
          {/* KPI Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard icon={<ShoppingCart className="size-6" />} label="طلبات اليوم" value="128" trend="+12% منذ الأمس" trendColor="text-green-500" />
            <KPICard icon={<DollarSign className="size-6" />} label="إجمالي الإيرادات (SDG)" value="450,000" trend="+8.4% هذا الشهر" trendColor="text-green-500" />
            <KPICard icon={<Users className="size-6" />} label="محلات جديدة" value="12" trend="الأسبوع الماضي" trendColor="text-slate-500" />
            <KPICard icon={<AlertTriangle className="size-6" />} label="تنبيهات انخفاض المخزون" value="5" trend="تحتاج إجراء فوري" trendColor="text-red-500" warning />
          </section>

          {/* Main Split View */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Orders Table */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-lg font-bold">آخر الطلبات</h2>
                <button className="text-sm font-medium text-primary hover:underline">عرض الكل</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-sm uppercase">
                      <th className="px-6 py-4 font-semibold">رقم الطلب</th>
                      <th className="px-6 py-4 font-semibold">اسم المحل</th>
                      <th className="px-6 py-4 font-semibold">الإجمالي</th>
                      <th className="px-6 py-4 font-semibold">الحالة</th>
                      <th className="px-6 py-4 font-semibold">التاريخ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <OrderRow id="#ORD-9021" store="بقالة النيل" total="12,500 SDG" status="تم التوصيل" date="منذ 24 دقيقة" statusColor="bg-green-100 text-green-700" />
                    <OrderRow id="#ORD-9022" store="سوبر ماركت الخرطوم" total="45,000 SDG" status="قيد المعالجة" date="منذ 1 ساعة" statusColor="bg-blue-100 text-blue-700" />
                    <OrderRow id="#ORD-9023" store="محل البركة" total="8,200 SDG" status="ملغي" date="منذ 3 ساعات" statusColor="bg-red-100 text-red-700" />
                    <OrderRow id="#ORD-9024" store="متجر النهضة" total="22,100 SDG" status="قيد المعالجة" date="منذ 5 ساعات" statusColor="bg-blue-100 text-blue-700" />
                  </tbody>
                </table>
              </div>
            </div>

            {/* Weekly Sales Chart Placeholder */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-lg font-bold">المبيعات الأسبوعية</h2>
                  <p className="text-sm text-slate-500">إجمالي SDG 2,800,000</p>
                </div>
                <div className="size-8 bg-slate-50 rounded flex items-center justify-center">
                  <TrendingUp className="size-4 text-slate-400" />
                </div>
              </div>
              <div className="flex-1 flex items-end justify-between gap-2 min-h-[200px]">
                <Bar height="60%" label="الأحد" />
                <Bar height="40%" label="الاثنين" />
                <Bar height="90%" label="الثلاثاء" active />
                <Bar height="75%" label="الأربعاء" />
                <Bar height="55%" label="الخميس" />
                <Bar height="30%" label="الجمعة" />
                <Bar height="80%" label="السبت" />
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="size-3 bg-primary rounded-full"></span>
                  <p className="text-sm font-medium">نمو المبيعات بنسبة 15.2% هذا الأسبوع</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
      active ? "bg-primary/10 text-primary border border-primary/20" : "text-slate-600 hover:bg-slate-100"
    )} href="#">
      {icon}
      <span className="font-medium">{label}</span>
    </a>
  );
}

function KPICard({ icon, label, value, trend, trendColor, warning }: { icon: React.ReactNode, label: string, value: string, trend: string, trendColor: string, warning?: boolean }) {
  return (
    <div className={cn(
      "bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4",
      warning && "bg-red-50/30 border-red-100"
    )}>
      <div className={cn(
        "p-3 rounded-lg",
        warning ? "bg-red-100 text-red-600" : "bg-primary/10 text-primary"
      )}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <h3 className={cn("text-2xl font-bold", warning && "text-red-600")}>{value}</h3>
        <p className={cn("text-xs font-medium", trendColor)}>{trend}</p>
      </div>
    </div>
  );
}

function OrderRow({ id, store, total, status, date, statusColor }: { id: string, store: string, total: string, status: string, date: string, statusColor: string }) {
  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-6 py-4 font-medium text-slate-900">{id}</td>
      <td className="px-6 py-4 text-slate-600">{store}</td>
      <td className="px-6 py-4 font-semibold">{total}</td>
      <td className="px-6 py-4">
        <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", statusColor)}>
          {status}
        </span>
      </td>
      <td className="px-6 py-4 text-slate-500 text-sm">{date}</td>
    </tr>
  );
}

function Bar({ height, label, active }: { height: string, label: string, active?: boolean }) {
  return (
    <div className="w-full flex flex-col items-center gap-2">
      <div 
        className={cn(
          "w-full rounded-t-lg transition-all",
          active ? "bg-primary" : "bg-slate-100"
        )} 
        style={{ height }}
      ></div>
      <span className={cn("text-[10px]", active ? "text-slate-900 font-bold" : "text-slate-400")}>{label}</span>
    </div>
  );
}
