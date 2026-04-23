import { useState } from 'react';

interface Invoice {
  id: number;
  number: string;
  customer: string;
  date: string;
  amount: number;
  paid: number;
  remaining: number;
  status: string;
  description: string;
}

const Invoices = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 1, number: 'INV001', customer: 'أحمد محمد', date: '2024-01-15', amount: 5000, paid: 5000, remaining: 0, status: 'مدفوعة', description: 'خدمات استشارية' },
    { id: 2, number: 'INV002', customer: 'فاطمة علي', date: '2024-01-14', amount: 3000, paid: 1000, remaining: 2000, status: 'جزئي', description: 'بيع منتجات' },
    { id: 3, number: 'INV003', customer: 'خالد حسن', date: '2024-01-13', amount: 8000, paid: 0, remaining: 8000, status: 'غير مدفوعة', description: 'مشروع تطوير' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const [formData, setFormData] = useState<Omit<Invoice, 'id' | 'remaining'>>({
    number: '',
    customer: '',
    date: '',
    amount: 0,
    paid: 0,
    status: 'غير مدفوعة',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const remaining = formData.amount - formData.paid;
    const newInvoice: Invoice = { ...formData, remaining, id: editingInvoice ? editingInvoice.id : Date.now() };
    if (editingInvoice) {
      setInvoices(invoices.map(inv => inv.id === editingInvoice.id ? newInvoice : inv));
    } else {
      setInvoices([...invoices, newInvoice]);
    }
    setShowForm(false);
    setEditingInvoice(null);
    setFormData({ number: '', customer: '', date: '', amount: 0, paid: 0, status: 'غير مدفوعة', description: '' });
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setFormData(invoice);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مدفوعة': return 'bg-green-100 text-green-800';
      case 'غير مدفوعة': return 'bg-red-100 text-red-800';
      case 'جزئي': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">الفواتير</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gold text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          إضافة فاتورة
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">{editingInvoice ? 'تعديل الفاتورة' : 'إضافة فاتورة جديدة'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">رقم الفاتورة</label>
              <input
                type="text"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">العميل</label>
              <input
                type="text"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">التاريخ</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">المبلغ</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">المدفوع</label>
              <input
                type="number"
                value={formData.paid}
                onChange={(e) => setFormData({ ...formData, paid: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">الحالة</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              >
                <option value="مدفوعة">مدفوعة</option>
                <option value="غير مدفوعة">غير مدفوعة</option>
                <option value="جزئي">جزئي</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">الوصف</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                rows={3}
              />
            </div>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn bg-green-500 hover:bg-green-600">
                {editingInvoice ? 'تحديث' : 'إضافة'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingInvoice(null);
                  setFormData({ number: '', customer: '', date: '', amount: 0, paid: 0, status: 'غير مدفوعة', description: '' });
                }}
                className="btn bg-gray-500 hover:bg-gray-600"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-right">رقم الفاتورة</th>
                <th className="px-4 py-2 text-right">العميل</th>
                <th className="px-4 py-2 text-right">التاريخ</th>
                <th className="px-4 py-2 text-right">المبلغ</th>
                <th className="px-4 py-2 text-right">المدفوع</th>
                <th className="px-4 py-2 text-right">المتبقي</th>
                <th className="px-4 py-2 text-right">الحالة</th>
                <th className="px-4 py-2 text-right">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t">
                  <td className="px-4 py-2">{invoice.number}</td>
                  <td className="px-4 py-2">{invoice.customer}</td>
                  <td className="px-4 py-2">{invoice.date}</td>
                  <td className="px-4 py-2">{invoice.amount} ريال</td>
                  <td className="px-4 py-2">{invoice.paid} ريال</td>
                  <td className="px-4 py-2">{invoice.remaining} ريال</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 text-xs rounded ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleEdit(invoice)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDelete(invoice.id)}
                      className="text-red-600 hover:underline"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Invoices;