import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, ToggleLeft, Shield, Lock, Unlock } from 'lucide-react'
import Layout from '../components/Layout'

type AdminSettings = {
  invoicesEnabled: boolean
  customersEnabled: boolean
  projectsEnabled: boolean
  expensesEnabled: boolean
  reportsEnabled: boolean
  servicesEnabled: boolean
  registrationsEnabled: boolean
  maintenanceMode: boolean
}

type User = {
  id: string
  fullName: string
  email: string
  role: string
  isActive: boolean
  isLocked: boolean
}

const SETTINGS_KEY = 'qayd_admin_settings'
const USERS_KEY = 'qayd_users'

const defaultSettings: AdminSettings = {
  invoicesEnabled: true,
  customersEnabled: true,
  projectsEnabled: true,
  expensesEnabled: true,
  reportsEnabled: true,
  servicesEnabled: true,
  registrationsEnabled: true,
  maintenanceMode: false,
}

const toggleLabels: Array<[keyof AdminSettings, string]> = [
  ['invoicesEnabled', 'الفواتير'],
  ['customersEnabled', 'العملاء'],
  ['projectsEnabled', 'المشاريع'],
  ['expensesEnabled', 'المصروفات'],
  ['reportsEnabled', 'التقارير'],
  ['servicesEnabled', 'الخدمات'],
  ['registrationsEnabled', 'التسجيلات الجديدة'],
  ['maintenanceMode', 'وضع الصيانة'],
]

export default function Admin() {
  const navigate = useNavigate()
  const [settings, setSettings] = useState<AdminSettings>(defaultSettings)
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    const rawSettings = localStorage.getItem(SETTINGS_KEY)
    const loadedSettings = rawSettings ? JSON.parse(rawSettings) : defaultSettings
    setSettings(loadedSettings)
    if (!rawSettings) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSettings))
    }

    const rawUsers = localStorage.getItem(USERS_KEY)
    if (rawUsers) {
      const parsed = JSON.parse(rawUsers) as User[]
      setUsers(parsed.map((user) => ({
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        isLocked: user.isLocked,
      })))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    const rawUser = localStorage.getItem('user')
    if (!rawUser) {
      navigate('/login')
      return
    }
    const currentUser = JSON.parse(rawUser)
    if (currentUser.role !== 'admin') {
      navigate('/dashboard')
    }
  }, [navigate])

  const handleToggle = (key: keyof AdminSettings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleUserActive = (id: string) => {
    setUsers((prev) => prev.map((user) => (user.id === id ? { ...user, isActive: !user.isActive } : user)))
  }

  const toggleUserLock = (id: string) => {
    setUsers((prev) => prev.map((user) => (user.id === id ? { ...user, isLocked: !user.isLocked } : user)))
  }

  return (
    <Layout>
      <div className="space-y-6">
        <section className="rounded-3xl bg-gradient-to-l from-slate-900 to-slate-800 p-6 text-white shadow-sm">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="mb-2 text-sm text-white/70">لوحة تحكم الأدمن</p>
              <h1 className="text-3xl font-black">إعدادات النظام والتحكم بالمستخدمين</h1>
              <p className="mt-2 text-white/70">يمكنك تشغيل أو إيقاف أي وحدة وإدارة حالة الحسابات فوراً.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate('/users')} className="rounded-2xl bg-amber-500 px-5 py-3 font-bold text-white hover:bg-amber-600 transition">فتح إدارة المستخدمين</button>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="text-right">
            <h2 className="text-xl font-black text-slate-900">أدوات التحكم</h2>
            <p className="mt-1 text-sm text-slate-500">تفعيل وإيقاف الوحدات مباشرة من النظام.</p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {toggleLabels.map(([key, label]) => (
              <button
                key={key}
                onClick={() => handleToggle(key)}
                className={`rounded-3xl border px-5 py-5 text-right transition ${settings[key] ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="mt-2 text-xs text-slate-500">{settings[key] ? 'مفعل' : 'معطل'}</p>
                  </div>
                  <ToggleLeft size={24} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="text-right">
            <h2 className="text-xl font-black text-slate-900">الوضع الحالي</h2>
            <p className="mt-1 text-sm text-slate-500">حالة النظام وعمليات الإقفال.</p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">المستخدمون المحفوظون</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{users.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">التسجيلات الجديدة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{settings.registrationsEnabled ? 'مفتوح' : 'مغلق'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">وضع الصيانة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{settings.maintenanceMode ? 'مفعل' : 'متوقف'}</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between text-right">
            <div>
              <h2 className="text-xl font-black text-slate-900">حالة المستخدمين</h2>
              <p className="mt-1 text-sm text-slate-500">تعطيل أو قفل الحسابات بسرعة دون الدخول إلى كل مستخدم.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
              <ShieldCheck size={18} /> الحالة العامة
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[900px] text-right">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-4 py-4 font-medium">الاسم</th>
                  <th className="px-4 py-4 font-medium">البريد</th>
                  <th className="px-4 py-4 font-medium">الدور</th>
                  <th className="px-4 py-4 font-medium">نشط</th>
                  <th className="px-4 py-4 font-medium">مغلق</th>
                  <th className="px-4 py-4 font-medium">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-slate-100 hover:bg-slate-50 transition">
                    <td className="px-4 py-4 font-semibold text-slate-900">{user.fullName}</td>
                    <td className="px-4 py-4">{user.email}</td>
                    <td className="px-4 py-4">{user.role}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{user.isActive ? 'نعم' : 'لا'}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.isLocked ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>{user.isLocked ? 'نعم' : 'لا'}</span>
                    </td>
                    <td className="px-4 py-4 space-x-2 rtl:space-x-reverse">
                      <button
                        onClick={() => toggleUserActive(user.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                      >
                        <Shield size={14} /> {user.isActive ? 'تعطيل' : 'تفعيل'}
                      </button>
                      <button
                        onClick={() => toggleUserLock(user.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                      >
                        {user.isLocked ? <Unlock size={14} /> : <Lock size={14} />} {user.isLocked ? 'فتح' : 'قفل'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Layout>
  )
}
