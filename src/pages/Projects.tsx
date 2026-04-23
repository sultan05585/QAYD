import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react'

type ProjectStatus = 'جديد' | 'قائم' | 'مكتمل' | 'متوقف'

type Project = {
  id: string
  name: string
  customerId: string
  customerName: string
  city: string
  startDate: string
  status: ProjectStatus
  projectValue: number
  paid: number
  remaining: number
  notes: string
}

type Customer = {
  id: string
  name: string
  phone: string
  city: string
  balance: number
  notes: string
}

const PROJECT_STORAGE_KEY = 'qayd_projects'
const CUSTOMER_STORAGE_KEY = 'qayd_customers'

const sampleCustomers: Customer[] = [
  { id: '1', name: 'أحمد محمد', phone: '0501234567', city: 'الرياض', balance: 5000, notes: 'عميل دائم' },
  { id: '2', name: 'فاطمة علي', phone: '0507654321', city: 'جدة', balance: 3000, notes: 'دفعات شهرية' },
  { id: '3', name: 'خالد حسن', phone: '0509876543', city: 'الدمام', balance: 12000, notes: 'شركة ناشئة' },
]

const sampleProjects: Project[] = [
  {
    id: '1',
    name: 'مشروع تطوير النظام',
    customerId: '1',
    customerName: 'أحمد محمد',
    city: 'الرياض',
    startDate: '2024-01-03',
    status: 'قائم',
    projectValue: 35000,
    paid: 18000,
    remaining: 17000,
    notes: 'متابعة دورية وتحديثات شهرية',
  },
  {
    id: '2',
    name: 'تصميم متجر إلكتروني',
    customerId: '2',
    customerName: 'فاطمة علي',
    city: 'جدة',
    startDate: '2024-01-10',
    status: 'جديد',
    projectValue: 22000,
    paid: 5000,
    remaining: 17000,
    notes: 'الاجتماع الأول الأسبوع القادم',
  },
  {
    id: '3',
    name: 'تركيب كاميرات مراقبة',
    customerId: '3',
    customerName: 'خالد حسن',
    city: 'الدمام',
    startDate: '2023-12-20',
    status: 'مكتمل',
    projectValue: 18000,
    paid: 18000,
    remaining: 0,
    notes: 'تم التسليم بنجاح',
  },
]

const initialForm = {
  name: '',
  customerId: '',
  customerName: '',
  city: '',
  startDate: '',
  status: 'جديد' as ProjectStatus,
  projectValue: 0,
  paid: 0,
  notes: '',
}

function statusBadge(status: ProjectStatus) {
  switch (status) {
    case 'جديد':
      return 'bg-sky-100 text-sky-700'
    case 'قائم':
      return 'bg-amber-100 text-amber-700'
    case 'مكتمل':
      return 'bg-emerald-100 text-emerald-700'
    case 'متوقف':
      return 'bg-rose-100 text-rose-700'
    default:
      return 'bg-slate-100 text-slate-700'
  }
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    const savedCustomers = localStorage.getItem(CUSTOMER_STORAGE_KEY)
    const loadedCustomers = savedCustomers ? (JSON.parse(savedCustomers) as Customer[]) : sampleCustomers
    setCustomers(loadedCustomers)

    const savedProjects = localStorage.getItem(PROJECT_STORAGE_KEY)
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects) as Project[])
    } else {
      const seeded = sampleProjects.map((project) => ({
        ...project,
        customerName:
          loadedCustomers.find((customer) => customer.id === project.customerId)?.name || project.customerName,
      }))
      localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(seeded))
      setProjects(seeded)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(projects))
  }, [projects])

  const filteredProjects = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return projects
    return projects.filter((project) =>
      [project.name, project.customerName, project.city, project.status, project.notes]
        .join(' ')
        .toLowerCase()
        .includes(term)
    )
  }, [projects, search])

  const projectCount = projects.length
  const totalProjectValue = projects.reduce((sum, project) => sum + project.projectValue, 0)
  const totalRemaining = projects.reduce((sum, project) => sum + project.remaining, 0)

  const openAddModal = () => {
    const firstCustomer = customers[0]
    setEditingId(null)
    setForm({
      ...initialForm,
      customerId: firstCustomer?.id || '',
      customerName: firstCustomer?.name || '',
      city: firstCustomer?.city || '',
      startDate: new Date().toISOString().slice(0, 10),
    })
    setShowModal(true)
  }

  const openEditModal = (project: Project) => {
    setEditingId(project.id)
    setForm({
      name: project.name,
      customerId: project.customerId,
      customerName: project.customerName,
      city: project.city,
      startDate: project.startDate,
      status: project.status,
      projectValue: project.projectValue,
      paid: project.paid,
      notes: project.notes,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingId(null)
    setForm(initialForm)
  }

  const handleCustomerChange = (customerId: string) => {
    const customer = customers.find((item) => item.id === customerId)
    setForm({
      ...form,
      customerId,
      customerName: customer?.name || '',
      city: customer?.city || '',
    })
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.customerId || !form.startDate || form.projectValue <= 0) {
      window.alert('يرجى تعبئة اسم المشروع، العميل، تاريخ البداية، وقيمة المشروع.')
      return
    }

    const remaining = Math.max(0, form.projectValue - form.paid)
    const project: Project = {
      id: editingId || Date.now().toString(),
      name: form.name,
      customerId: form.customerId,
      customerName: form.customerName,
      city: form.city,
      startDate: form.startDate,
      status: form.status,
      projectValue: form.projectValue,
      paid: form.paid,
      remaining,
      notes: form.notes,
    }

    setProjects((prev) =>
      editingId ? prev.map((item) => (item.id === editingId ? project : item)) : [project, ...prev]
    )
    closeModal()
  }

  const handleDelete = (id: string) => {
    const confirmed = window.confirm('هل تريد حذف المشروع نهائياً؟')
    if (!confirmed) return
    setProjects((prev) => prev.filter((project) => project.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-right">
            <h1 className="text-3xl font-black text-slate-900">إدارة المشاريع</h1>
            <p className="mt-2 text-slate-500">تابع المشاريع المرتبطة بالعملاء مباشرة وحفظها في المتصفح.</p>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-white font-bold transition hover:bg-amber-600"
          >
            <Plus size={18} />
            إضافة مشروع جديد
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
            <p className="text-sm text-slate-500">عدد المشاريع</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{projectCount}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
            <p className="text-sm text-slate-500">قيمة المشاريع</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{totalProjectValue.toLocaleString('ar-EG')} ر.س</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
            <p className="text-sm text-slate-500">الرصيد المتبقي</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{totalRemaining.toLocaleString('ar-EG')} ر.س</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-right">
            <h2 className="text-xl font-black text-slate-900">سجل المشاريع</h2>
            <p className="mt-1 text-sm text-slate-500">ابحث وعدّل المشاريع المرتبطة بالعملاء بسهولة.</p>
          </div>
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="ابحث عن مشروع..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-slate-700 outline-none transition focus:border-amber-400 focus:bg-white"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-right">
            <thead className="bg-slate-50">
              <tr className="text-sm text-slate-500">
                <th className="px-4 py-4 font-medium">اسم المشروع</th>
                <th className="px-4 py-4 font-medium">العميل</th>
                <th className="px-4 py-4 font-medium">المدينة</th>
                <th className="px-4 py-4 font-medium">بداية المشروع</th>
                <th className="px-4 py-4 font-medium">قيمة المشروع</th>
                <th className="px-4 py-4 font-medium">المدفوع</th>
                <th className="px-4 py-4 font-medium">المتبقي</th>
                <th className="px-4 py-4 font-medium">الحالة</th>
                <th className="px-4 py-4 font-medium">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <tr key={project.id} className="border-t border-slate-100 hover:bg-slate-50 transition">
                    <td className="px-4 py-4 font-semibold text-slate-900">{project.name}</td>
                    <td className="px-4 py-4">{project.customerName}</td>
                    <td className="px-4 py-4">{project.city}</td>
                    <td className="px-4 py-4">{project.startDate}</td>
                    <td className="px-4 py-4">{project.projectValue.toLocaleString('ar-EG')} ر.س</td>
                    <td className="px-4 py-4">{project.paid.toLocaleString('ar-EG')} ر.س</td>
                    <td className="px-4 py-4">{project.remaining.toLocaleString('ar-EG')} ر.س</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(project.status)}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 space-x-2 rtl:space-x-reverse">
                      <button
                        onClick={() => openEditModal(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        <Pencil size={16} />
                        تعديل
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                      >
                        <Trash2 size={16} />
                        حذف
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="px-4 py-16 text-center text-slate-500">
                    لا توجد مشاريع حالياً. أضف مشروعاً جديداً لبدء المتابعة.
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
                <h2 className="text-2xl font-black text-slate-900">{editingId ? 'تعديل المشروع' : 'مشروع جديد'}</h2>
                <p className="mt-1 text-sm text-slate-500">نموذج مشروع شامل للتسجيل والمتابعة.</p>
              </div>
              <button onClick={closeModal} className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6 px-6 py-6">
              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">اسم المشروع</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">العميل</label>
                  <select
                    value={form.customerId}
                    onChange={(e) => handleCustomerChange(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  >
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">المدينة</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">تاريخ البداية</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">حالة المشروع</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  >
                    <option value="جديد">جديد</option>
                    <option value="قائم">قائم</option>
                    <option value="مكتمل">مكتمل</option>
                    <option value="متوقف">متوقف</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700">قيمة المشروع</label>
                  <input
                    type="number"
                    value={form.projectValue}
                    onChange={(e) => setForm({ ...form, projectValue: Number(e.target.value) })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">المدفوع</label>
                  <input
                    type="number"
                    value={form.paid}
                    onChange={(e) => setForm({ ...form, paid: Number(e.target.value) })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">ملاحظات</label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="ملاحظات المشروع"
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-4 text-right">
                  <p className="text-sm text-slate-500">المتبقي</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">{Math.max(0, form.projectValue - form.paid).toLocaleString('ar-EG')} ر.س</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-right">
                  <p className="text-sm text-slate-500">العميل المحدد</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">{form.customerName}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-right">
                  <p className="text-sm text-slate-500">الحالة الحالية</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">{form.status}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button type="submit" className="rounded-2xl bg-amber-500 px-6 py-3 text-white font-bold transition hover:bg-amber-600">
                  حفظ المشروع
                </button>
                <button type="button" onClick={closeModal} className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-slate-700 font-semibold transition hover:bg-slate-50">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
