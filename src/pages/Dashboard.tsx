import Layout from '../components/Layout'
import {
  FileText,
  Users,
  Wallet,
  TrendingUp,
  CalendarDays,
  Bell,
  Search,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const stats = [
  {
    title: 'إجمالي الفواتير',
    value: '24,500 ريال',
    icon: FileText,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    title: 'عدد العملاء',
    value: '18',
    icon: Users,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    title: 'إجمالي المصروفات',
    value: '8,750 ريال',
    icon: Wallet,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
  {
    title: 'صافي النتيجة',
    value: '15,750 ريال',
    icon: TrendingUp,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
]

const recentInvoices = [
  { id: 'INV-1001', customer: 'أحمد محمد', amount: '5,000 ريال', status: 'مدفوعة' },
  { id: 'INV-1002', customer: 'فاطمة علي', amount: '3,200 ريال', status: 'جزئي' },
  { id: 'INV-1003', customer: 'خالد حسن', amount: '2,800 ريال', status: 'غير مدفوعة' },
]

const monthlyData = [
  { month: 'يناير', value: 45 },
  { month: 'فبراير', value: 65 },
  { month: 'مارس', value: 55 },
  { month: 'أبريل', value: 80 },
  { month: 'مايو', value: 62 },
  { month: 'يونيو', value: 90 },
]

function statusClass(status: string) {
  if (status === 'مدفوعة') return 'bg-emerald-50 text-emerald-700'
  if (status === 'جزئي') return 'bg-amber-50 text-amber-700'
  return 'bg-rose-50 text-rose-700'
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const today = new Date().toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const filteredInvoices = useMemo(() => {
    if (!search.trim()) return recentInvoices
    return recentInvoices.filter((invoice) =>
      [invoice.id, invoice.customer, invoice.amount, invoice.status]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [search])

  const handleSearch = () => {
    const term = search.trim().toLowerCase()

    if (!term) return

    if (term.includes('عميل') || term.includes('العملاء') || term.includes('customer')) {
      navigate('/customers')
      return
    }

    if (term.includes('فاتورة') || term.includes('الفواتير') || term.includes('invoice')) {
      navigate('/invoices')
      return
    }

    if (term.includes('مصروف') || term.includes('المصروفات') || term.includes('expense')) {
      navigate('/expenses')
      return
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        <section className="rounded-[28px] bg-gradient-to-l from-slate-900 to-slate-800 p-6 text-white shadow-sm">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="mb-2 text-sm text-white/70">مرحبًا بك في QAYD</p>
              <h1 className="text-3xl font-black">لوحة التحكم الرئيسية</h1>
              <p className="mt-2 text-white/70">
                تابع الفواتير والعملاء والمصروفات من مكان واحد بسهولة ووضوح.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm">
                <CalendarDays size={18} />
                <span>{today}</span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm">
                <Bell size={18} />
                <span>3 تنبيهات جديدة</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60" size={18} />
              <input
                type="text"
                placeholder="ابحث في النظام... مثال: العملاء / الفواتير / المصروفات"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch()
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/10 py-3 pr-11 pl-4 text-white placeholder:text-white/50 outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/20"
            >
              بحث
            </button>

            <button
              onClick={() => navigate('/invoices')}
              className="rounded-2xl bg-amber-500 px-6 py-3 font-bold text-white transition hover:bg-amber-600"
            >
              إنشاء فاتورة جديدة
            </button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.title}
                onClick={() => {
                  if (item.title.includes('العملاء')) navigate('/customers')
                  else if (item.title.includes('المصروفات')) navigate('/expenses')
                  else navigate('/invoices')
                }}
                className="rounded-[28px] bg-white p-5 text-right shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className={`rounded-2xl p-3 ${item.bg} ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h3 className="mt-2 text-3xl font-black text-slate-900">{item.value}</h3>
              </button>
            )
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2 rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-black">الأداء الشهري</h3>
              <span className="text-sm text-slate-500">آخر 6 أشهر</span>
            </div>

            <div className="flex h-72 items-end justify-between gap-3">
              {monthlyData.map((item) => (
                <div key={item.month} className="flex flex-1 flex-col items-center gap-3">
                  <div className="flex h-56 w-full items-end">
                    <div
                      className="w-full rounded-t-2xl bg-gradient-to-t from-amber-500 to-yellow-400 transition hover:opacity-90"
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-500">{item.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h3 className="mb-4 text-xl font-black">إجراءات سريعة</h3>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/customers')}
                className="w-full rounded-2xl bg-amber-500 px-4 py-3 font-bold text-white transition hover:bg-amber-600"
              >
                إضافة عميل
              </button>

              <button
                onClick={() => navigate('/invoices')}
                className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white transition hover:bg-slate-800"
              >
                إنشاء فاتورة
              </button>

              <button
                onClick={() => navigate('/expenses')}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
              >
                تسجيل مصروف
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">ملخص اليوم</p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>فواتير جديدة</span>
                  <strong>4</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>عملاء جدد</span>
                  <strong>2</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>مصروفات اليوم</span>
                  <strong>1,250 ريال</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-black">آخر الفواتير</h3>
            <span className="text-sm text-slate-500">محدث الآن</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-right">
              <thead>
                <tr className="border-b border-slate-200 text-sm text-slate-500">
                  <th className="px-3 py-3 font-medium">رقم الفاتورة</th>
                  <th className="px-3 py-3 font-medium">العميل</th>
                  <th className="px-3 py-3 font-medium">المبلغ</th>
                  <th className="px-3 py-3 font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-slate-100">
                    <td className="px-3 py-4 font-bold text-slate-900">{invoice.id}</td>
                    <td className="px-3 py-4">{invoice.customer}</td>
                    <td className="px-3 py-4">{invoice.amount}</td>
                    <td className="px-3 py-4">
                      <span className={`rounded-full px-3 py-1 text-sm font-medium ${statusClass(invoice.status)}`}>
                        {invoice.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredInvoices.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-8 text-center text-slate-500">
                      لا توجد نتائج مطابقة للبحث
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Layout>
  )
}