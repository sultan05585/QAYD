import Layout from '../components/Layout'
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

type Customer = {
  id: string
  name: string
  phone: string
  city: string
  balance: number
  notes: string
}

const STORAGE_KEY = 'qayd_customers'

const sampleCustomers: Customer[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    phone: '0501234567',
    city: 'الرياض',
    balance: 5000,
    notes: 'عميل دائم',
  },
  {
    id: '2',
    name: 'فاطمة علي',
    phone: '0507654321',
    city: 'جدة',
    balance: 3000,
    notes: 'دفعات شهرية',
  },
]

const emptyForm: Omit<Customer, 'id'> = {
  name: '',
  phone: '',
  city: '',
  balance: 0,
  notes: '',
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Customer, 'id'>>(emptyForm)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setCustomers(JSON.parse(saved))
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleCustomers))
      setCustomers(sampleCustomers)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers))
  }, [customers])

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      [customer.name, customer.phone, customer.city, customer.notes]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [customers, search])

  const openAddModal = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  const openEditModal = (customer: Customer) => {
    setEditingId(customer.id)
    setForm({
      name: customer.name,
      phone: customer.phone,
      city: customer.city,
      balance: customer.balance,
      notes: customer.notes,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSave = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.city.trim()) {
      alert('فضلاً أكمل اسم العميل ورقم الجوال والمدينة')
      return
    }

    if (editingId) {
      setCustomers((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      )
    } else {
      const newCustomer: Customer = {
        id: Date.now().toString(),
        ...form,
      }
      setCustomers((prev) => [newCustomer, ...prev])
    }

    closeModal()
  }

  const handleDelete = (id: string) => {
    const ok = window.confirm('هل أنت متأكد من حذف العميل؟')
    if (!ok) return
    setCustomers((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-right">
              <h3 className="text-2xl font-black">إدارة العملاء</h3>
              <p className="mt-1 text-sm text-slate-500">
                إضافة وتعديل وحذف وبحث العملاء بشكل فعلي
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 font-bold text-white transition hover:bg-amber-600"
            >
              <Plus size={18} />
              إضافة عميل
            </button>
          </div>

          <div className="relative mt-5">
            <Search
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="ابحث عن عميل..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-11 pl-4 outline-none transition focus:border-amber-400 focus:bg-white"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-right">
              <thead className="bg-slate-50">
                <tr className="text-sm text-slate-500">
                  <th className="px-4 py-4 font-medium">اسم العميل</th>
                  <th className="px-4 py-4 font-medium">رقم الجوال</th>
                  <th className="px-4 py-4 font-medium">المدينة</th>
                  <th className="px-4 py-4 font-medium">الرصيد</th>
                  <th className="px-4 py-4 font-medium">ملاحظات</th>
                  <th className="px-4 py-4 font-medium">الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-t border-slate-100">
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {customer.name}
                    </td>
                    <td className="px-4 py-4">{customer.phone}</td>
                    <td className="px-4 py-4">{customer.city}</td>
                    <td className="px-4 py-4 font-bold text-amber-700">
                      {customer.balance.toLocaleString('en-US')} ريال
                    </td>
                    <td className="px-4 py-4 text-slate-500">{customer.notes}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(customer)}
                          className="inline-flex items-center gap-1 rounded-xl bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700 hover:bg-sky-100"
                        >
                          <Pencil size={14} />
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDelete(customer.id)}
                          className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 size={14} />
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                      لا توجد نتائج
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <button
                  onClick={closeModal}
                  className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                >
                  <X size={18} />
                </button>
                <h3 className="text-2xl font-black">
                  {editingId ? 'تعديل العميل' : 'إضافة عميل جديد'}
                </h3>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">اسم العميل</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">رقم الجوال</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">المدينة</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">الرصيد</label>
                  <input
                    type="number"
                    value={form.balance}
                    onChange={(e) =>
                      setForm({ ...form, balance: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium">ملاحظات</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={4}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleSave}
                  className="rounded-2xl bg-amber-500 px-6 py-3 font-bold text-white hover:bg-amber-600"
                >
                  {editingId ? 'حفظ التعديلات' : 'إضافة العميل'}
                </button>
                <button
                  onClick={closeModal}
                  className="rounded-2xl border border-slate-300 px-6 py-3 font-bold text-slate-700 hover:bg-slate-50"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}