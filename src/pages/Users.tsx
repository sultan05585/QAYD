import { useEffect, useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2, Lock, Unlock, CheckCircle2, Slash, X } from 'lucide-react'
import Layout from '../components/Layout'

type UserRole = 'admin' | 'manager' | 'employee' | 'viewer'

type User = {
  id: string
  fullName: string
  email: string
  password: string
  role: UserRole
  isActive: boolean
  isLocked: boolean
  canAccessInvoices: boolean
  canAccessCustomers: boolean
  canAccessProjects: boolean
  canAccessExpenses: boolean
  canAccessReports: boolean
  canManageUsers: boolean
  createdAt: string
  lastLogin?: string
}

const STORAGE_KEY = 'qayd_users'

const defaultAdmin: User = {
  id: 'admin',
  fullName: 'مدير النظام',
  email: 'admin@qayd.cloud',
  password: '12345678',
  role: 'admin',
  isActive: true,
  isLocked: false,
  canAccessInvoices: true,
  canAccessCustomers: true,
  canAccessProjects: true,
  canAccessExpenses: true,
  canAccessReports: true,
  canManageUsers: true,
  createdAt: new Date().toISOString(),
}

const emptyForm: Omit<User, 'id' | 'createdAt' | 'lastLogin'> = {
  fullName: '',
  email: '',
  password: '',
  role: 'viewer',
  isActive: true,
  isLocked: false,
  canAccessInvoices: true,
  canAccessCustomers: true,
  canAccessProjects: true,
  canAccessExpenses: true,
  canAccessReports: true,
  canManageUsers: false,
}

const roles: { label: string; value: UserRole }[] = [
  { label: 'مدير', value: 'admin' },
  { label: 'مدير مشروع', value: 'manager' },
  { label: 'موظف', value: 'employee' },
  { label: 'مشاهد', value: 'viewer' },
]

const permissionLabels: Array<[keyof Omit<User, 'id' | 'fullName' | 'email' | 'password' | 'role' | 'isActive' | 'isLocked' | 'createdAt' | 'lastLogin'>, string]> = [
  ['canAccessInvoices', 'الفواتير'],
  ['canAccessCustomers', 'العملاء'],
  ['canAccessProjects', 'المشاريع'],
  ['canAccessExpenses', 'المصروفات'],
  ['canAccessReports', 'التقارير'],
  ['canManageUsers', 'إدارة المستخدمين'],
]

export default function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<User, 'id' | 'createdAt' | 'lastLogin'>>(emptyForm)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as User[]
      setUsers(parsed)
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultAdmin]))
      setUsers([defaultAdmin])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  }, [users])

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return users
    return users.filter((user) =>
      [user.fullName, user.email, user.role]
        .join(' ')
        .toLowerCase()
        .includes(term)
    )
  }, [users, search])

  const openAddModal = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const openEditModal = (user: User) => {
    setEditingId(user.id)
    setForm({
      fullName: user.fullName,
      email: user.email,
      password: user.password,
      role: user.role,
      isActive: user.isActive,
      isLocked: user.isLocked,
      canAccessInvoices: user.canAccessInvoices,
      canAccessCustomers: user.canAccessCustomers,
      canAccessProjects: user.canAccessProjects,
      canAccessExpenses: user.canAccessExpenses,
      canAccessReports: user.canAccessReports,
      canManageUsers: user.canManageUsers,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSave = () => {
    if (!form.fullName.trim() || !form.email.trim() || !form.password.trim()) {
      window.alert('يرجى تعبئة الاسم الكامل، البريد الإلكتروني وكلمة المرور.')
      return
    }

    const duplicateEmail = users.some(
      (user) => user.email === form.email && user.id !== editingId
    )

    if (duplicateEmail) {
      window.alert('البريد الإلكتروني مستخدم بالفعل.')
      return
    }

    if (editingId) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingId ? { ...user, ...form } : user
        )
      )
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        lastLogin: undefined,
        ...form,
      }
      setUsers((prev) => [newUser, ...prev])
    }

    closeModal()
  }

  const handleDelete = (id: string) => {
    const confirmed = window.confirm('هل تريد حذف المستخدم نهائياً؟')
    if (!confirmed) return
    setUsers((prev) => prev.filter((user) => user.id !== id))
  }

  const toggleLock = (id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, isLocked: !user.isLocked } : user
      )
    )
  }

  const toggleActive = (id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, isActive: !user.isActive } : user
      )
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-right">
              <h1 className="text-3xl font-black text-slate-900">إدارة المستخدمين</h1>
              <p className="mt-2 text-slate-500">أنشئ وحكم على الحسابات وصلاحيات الوصول لكل وحدة.</p>
            </div>
            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-white font-bold transition hover:bg-amber-600"
            >
              <Plus size={18} /> إضافة مستخدم
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">عدد المستخدمين</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{users.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">الحسابات النشطة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{users.filter((user) => user.isActive).length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">الحسابات المغلقة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{users.filter((user) => user.isLocked).length}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-right">
              <h2 className="text-xl font-black text-slate-900">السجل</h2>
              <p className="mt-1 text-sm text-slate-500">ابحث عن حساب، غيّر دوره، أو عدّل صلاحياته بسرعة.</p>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="ابحث عن مستخدم..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-slate-700 outline-none transition focus:border-amber-400 focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-right">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-4 py-4 font-medium">المستخدم</th>
                  <th className="px-4 py-4 font-medium">البريد الإلكتروني</th>
                  <th className="px-4 py-4 font-medium">الدور</th>
                  <th className="px-4 py-4 font-medium">الحالة</th>
                  <th className="px-4 py-4 font-medium">محجوز</th>
                  <th className="px-4 py-4 font-medium">آخر تسجيل</th>
                  <th className="px-4 py-4 font-medium">صلاحيات</th>
                  <th className="px-4 py-4 font-medium">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="border-t border-slate-100 hover:bg-slate-50 transition">
                      <td className="px-4 py-4 font-semibold text-slate-900">{user.fullName}</td>
                      <td className="px-4 py-4">{user.email}</td>
                      <td className="px-4 py-4 capitalize">{user.role}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {user.isActive ? 'نشط' : 'غير نشط'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.isLocked ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>
                          {user.isLocked ? 'مغلق' : 'غير مغلق'}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-500">{user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('ar-SA') : '---'}</td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-1">
                          {permissionLabels
                            .filter(([key]) => user[key])
                            .map(([key, label]) => (
                              <span key={key} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{label}</span>
                            ))}
                        </div>
                      </td>
                      <td className="px-4 py-4 space-x-2 rtl:space-x-reverse">
                        <button
                          onClick={() => openEditModal(user)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil size={14} /> تعديل
                        </button>
                        <button
                          onClick={() => toggleActive(user.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
                        >
                          {user.isActive ? <CheckCircle2 size={14} /> : <Slash size={14} />} {user.isActive ? 'تعطيل' : 'تفعيل'}
                        </button>
                        <button
                          onClick={() => toggleLock(user.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                          {user.isLocked ? <Unlock size={14} /> : <Lock size={14} />} {user.isLocked ? 'فتح' : 'قفل'}
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 size={14} /> حذف
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                      لا يوجد مستخدمون.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
                <div className="text-right">
                  <h2 className="text-2xl font-black text-slate-900">{editingId ? 'تعديل المستخدم' : 'مستخدم جديد'}</h2>
                  <p className="mt-1 text-sm text-slate-500">اضبط الصلاحيات والحالة قبل حفظ الحساب.</p>
                </div>
                <button onClick={closeModal} className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 px-6 py-6">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">الاسم الكامل</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">كلمة المرور</label>
                    <input
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">الدور</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-400"
                    >
                      {roles.map((item) => (
                        <option key={item.value} value={item.value}>{item.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                      className="h-5 w-5 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-sm text-slate-700">نشط</span>
                  </label>
                  <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={form.isLocked}
                      onChange={(e) => setForm({ ...form, isLocked: e.target.checked })}
                      className="h-5 w-5 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-sm text-slate-700">مغلق</span>
                  </label>
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {permissionLabels.map(([key, label]) => (
                    <label key={key} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                        className="h-5 w-5 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
                      />
                      <span className="text-sm text-slate-700">{label}</span>
                    </label>
                  ))}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <button onClick={handleSave} className="rounded-2xl bg-amber-500 px-6 py-3 text-white font-bold hover:bg-amber-600 transition">
                    حفظ المستخدم
                  </button>
                  <button onClick={closeModal} className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-slate-700 font-bold hover:bg-slate-50 transition">
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
