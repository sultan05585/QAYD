import { useEffect, useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2, CheckCircle2, Slash, X } from 'lucide-react'
import Layout from '../components/Layout'

type Service = {
  id: string
  name: string
  category: string
  description: string
  unitPrice: number
  taxRate: number
  isActive: boolean
}

const STORAGE_KEY = 'qayd_services'

const sampleServices: Service[] = [
  { id: '1', name: 'إعداد فاتورة', category: 'محاسبة', description: 'تحضير فاتورة متكاملة للعميل مع ضريبة وقيمة نهائية.', unitPrice: 350, taxRate: 15, isActive: true },
  { id: '2', name: 'إدارة مشروع', category: 'خدمات', description: 'متابعة وإدارة المهام والمخرجات حتى التسليم.', unitPrice: 550, taxRate: 15, isActive: true },
  { id: '3', name: 'إشراف هندسي', category: 'استشارات', description: 'متابعة الموقع وتقديم التقارير الهندسية اليومية.', unitPrice: 420, taxRate: 15, isActive: true },
  { id: '4', name: 'تصميم', category: 'إبداع', description: 'تصميم هوية وأصول رقمية تسويقية احترافية.', unitPrice: 680, taxRate: 15, isActive: true },
  { id: '5', name: 'صيانة', category: 'دعم', description: 'دعم وصيانة تقنية للمشاريع بعد التسليم.', unitPrice: 300, taxRate: 15, isActive: true },
  { id: '6', name: 'استشارة مالية', category: 'محاسبة', description: 'تحليل مالي وتقديم استشارات لتحقيق أفضل النتائج.', unitPrice: 450, taxRate: 15, isActive: true },
]

const emptyForm: Omit<Service, 'id'> = {
  name: '',
  category: '',
  description: '',
  unitPrice: 0,
  taxRate: 15,
  isActive: true,
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Service, 'id'>>(emptyForm)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      setServices(JSON.parse(raw))
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleServices))
      setServices(sampleServices)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services))
  }, [services])

  const filteredServices = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return services
    return services.filter((service) =>
      [service.name, service.category, service.description]
        .join(' ')
        .toLowerCase()
        .includes(term)
    )
  }, [services, search])

  const openAddModal = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const openEditModal = (service: Service) => {
    setEditingId(service.id)
    setForm({
      name: service.name,
      category: service.category,
      description: service.description,
      unitPrice: service.unitPrice,
      taxRate: service.taxRate,
      isActive: service.isActive,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSave = () => {
    if (!form.name.trim() || !form.category.trim() || form.unitPrice <= 0) {
      window.alert('يرجى تعبئة اسم الخدمة، الفئة والسعر.')
      return
    }

    if (editingId) {
      setServices((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      )
    } else {
      const newService: Service = {
        id: Date.now().toString(),
        ...form,
      }
      setServices((prev) => [newService, ...prev])
    }

    closeModal()
  }

  const handleDelete = (id: string) => {
    const confirmed = window.confirm('هل تريد حذف هذه الخدمة نهائياً؟')
    if (!confirmed) return
    setServices((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleActive = (id: string) => {
    setServices((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-right">
              <h1 className="text-3xl font-black text-slate-900">إدارة الخدمات</h1>
              <p className="mt-2 text-slate-500">أضف وخفّض ونظم الخدمات مع حفظ تلقائي في المتصفح.</p>
            </div>
            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-white font-bold transition hover:bg-amber-600"
            >
              <Plus size={18} /> إضافة خدمة
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">إجمالي الخدمات</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{services.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">الخدمات المفعلة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{services.filter((item) => item.isActive).length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-right">
              <p className="text-sm text-slate-500">الخدمات الموقوفة</p>
              <p className="mt-3 text-3xl font-black text-slate-900">{services.filter((item) => !item.isActive).length}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-right">
              <h2 className="text-xl font-black text-slate-900">قائمة الخدمات</h2>
              <p className="mt-1 text-sm text-slate-500">ابحث بسرعة وأدخل التعديلات الضرورية.</p>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="ابحث عن خدمة..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-12 pl-4 text-slate-700 outline-none transition focus:border-amber-400 focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {filteredServices.map((service) => (
            <div key={service.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 text-right">
                <div>
                  <h3 className="text-xl font-black text-slate-900">{service.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{service.category}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${service.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}
                >
                  {service.isActive ? 'مفعل' : 'متوقف'}
                </span>
              </div>

              <p className="mt-4 text-slate-600">{service.description}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4 text-right">
                  <p className="text-sm text-slate-500">سعر الوحدة</p>
                  <p className="mt-2 text-lg font-bold text-slate-900">{service.unitPrice.toLocaleString('ar-EG')} ر.س</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-right">
                  <p className="text-sm text-slate-500">نسبة الضريبة</p>
                  <p className="mt-2 text-lg font-bold text-slate-900">{service.taxRate}%</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-right">
                <button
                  onClick={() => openEditModal(service)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  <Pencil size={16} /> تعديل
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 size={16} /> حذف
                </button>
                <button
                  onClick={() => toggleActive(service.id)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${service.isActive ? 'bg-rose-50 text-rose-700 hover:bg-rose-100' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
                >
                  {service.isActive ? <Slash size={16} /> : <CheckCircle2 size={16} />}
                  {service.isActive ? 'إيقاف' : 'تفعيل'}
                </button>
              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
              لا توجد خدمات تطابق بحثك.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
                <div className="text-right">
                  <h2 className="text-2xl font-black text-slate-900">{editingId ? 'تعديل الخدمة' : 'خدمة جديدة'}</h2>
                  <p className="mt-1 text-sm text-slate-500">حفظ الخدمة في التخزين المحلي واستخدامها في الفواتير.</p>
                </div>
                <button onClick={closeModal} className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 px-6 py-6">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">اسم الخدمة</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">الفئة</label>
                    <input
                      type="text"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">الوصف</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={4}
                    className="mt-2 w-full rounded-3xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">سعر الوحدة</label>
                    <input
                      type="number"
                      min={0}
                      value={form.unitPrice}
                      onChange={(e) => setForm({ ...form, unitPrice: Number(e.target.value) })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">نسبة الضريبة</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={form.taxRate}
                      onChange={(e) => setForm({ ...form, taxRate: Number(e.target.value) })}
                      className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="block text-sm font-medium text-slate-700 mb-2">الحالة</label>
                    <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={form.isActive}
                        onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                        className="h-5 w-5 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
                      />
                      <span className="text-sm text-slate-700">مفعل</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <button onClick={handleSave} className="rounded-2xl bg-amber-500 px-6 py-3 text-white font-bold hover:bg-amber-600 transition">
                    حفظ الخدمة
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
