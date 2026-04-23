import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, Users, FileText, Wallet, Receipt, CreditCard, FileBarChart2, Layers, LogOut, Menu, ShieldCheck, Wrench } from 'lucide-react'
import { useMemo, useState } from 'react'

type LayoutProps = {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const user = useMemo(() => {
    const raw = localStorage.getItem('user')
    return raw
      ? JSON.parse(raw)
      : { name: 'أحمد محمد', email: 'user@qayd.app', role: 'viewer' }
  }, [])

  const adminSettings = useMemo(() => {
    const raw = localStorage.getItem('qayd_admin_settings')
    return raw
      ? JSON.parse(raw)
      : {
          invoicesEnabled: true,
          customersEnabled: true,
          projectsEnabled: true,
          expensesEnabled: true,
          reportsEnabled: true,
          servicesEnabled: true,
          registrationsEnabled: true,
          maintenanceMode: false,
        }
  }, [])

  const menuItems = [
    { path: '/dashboard', label: 'لوحة التحكم', icon: BarChart3 },
    { path: '/customers', label: 'العملاء', icon: Users, feature: 'customersEnabled' },
    { path: '/projects', label: 'المشاريع', icon: Layers, feature: 'projectsEnabled' },
    { path: '/services', label: 'الخدمات', icon: Wrench, feature: 'servicesEnabled' },
    { path: '/invoices', label: 'الفواتير', icon: FileText, feature: 'invoicesEnabled' },
    { path: '/expenses', label: 'المصروفات', icon: Wallet, feature: 'expensesEnabled' },
    { path: '/receipt-voucher', label: 'سند قبض', icon: Receipt, feature: 'expensesEnabled' },
    { path: '/payment-voucher', label: 'سند صرف', icon: CreditCard, feature: 'expensesEnabled' },
    { path: '/reports', label: 'التقارير', icon: FileBarChart2, feature: 'reportsEnabled' },
  ]

  const filteredMenu = menuItems.filter((item) => {
    if (!item.feature) return true
    return adminSettings[item.feature as keyof typeof adminSettings]
  })

  if (user?.role === 'admin') {
    filteredMenu.push({ path: '/users', label: 'المستخدمون', icon: Users })
    filteredMenu.push({ path: '/admin', label: 'صفحة الأدمن', icon: ShieldCheck })
  }

  const pageTitle =
    filteredMenu.find((item) => item.path === location.pathname)?.label || 'QAYD'

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
    navigate('/login')
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72 border-l border-slate-200 bg-white shadow-xl transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-center border-b border-slate-200 bg-gradient-to-l from-amber-500 to-yellow-600 text-white">
          <h1 className="text-3xl font-black tracking-wide">QAYD</h1>
        </div>

        <div className="flex h-[calc(100%-80px)] flex-col">
          <nav className="flex-1 space-y-2 p-4">
            {filteredMenu.map((item) => {
              const Icon = item.icon
              const active = location.pathname === item.path

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                    active
                      ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-medium">{item.label}</span>
                  <Icon size={20} />
                </Link>
              )
            })}
          </nav>

          <div className="border-t border-slate-200 p-4">
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 font-bold text-white">
                {user?.name?.[0] || 'م'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{user?.name || 'مستخدم'}</p>
                <p className="truncate text-xs text-slate-500">نسخة مجانية</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 font-medium text-rose-600 transition hover:bg-rose-100"
            >
              <LogOut size={18} />
              تسجيل الخروج
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:mr-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="text-right">
              <h2 className="text-2xl font-black text-slate-900">{pageTitle}</h2>
              <p className="text-sm text-slate-500">نظام محاسبي عربي بسيط وعملي</p>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}