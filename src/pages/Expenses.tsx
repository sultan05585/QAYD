import { useState } from 'react';

interface Expense {
  id: number;
  date: string;
  type: string;
  amount: number;
  paymentMethod: string;
  reference: string;
  notes: string;
}

const Expenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, date: '2024-01-15', type: 'أدوات مكتبية', amount: 2000, paymentMethod: 'نقدي', reference: 'REC001', notes: 'شراء أقلام وورق' },
    { id: 2, date: '2024-01-14', type: 'فواتير', amount: 1500, paymentMethod: 'تحويل', reference: 'TRX002', notes: 'فاتورة الكهرباء' },
    { id: 3, date: '2024-01-13', type: 'صيانة', amount: 3000, paymentMethod: 'شيك', reference: 'CHK003', notes: 'صيانة السيارة' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [formData, setFormData] = useState<Omit<Expense, 'id'>>({
    date: '',
    type: '',
    amount: 0,
    paymentMethod: '',
    reference: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingExpense) {
      setExpenses(expenses.map(exp => exp.id === editingExpense.id ? { ...exp, ...formData } : exp));
    } else {
      setExpenses([...expenses, { ...formData, id: Date.now() }]);
    }
    setShowForm(false);
    setEditingExpense(null);
    setFormData({ date: '', type: '', amount: 0, paymentMethod: '', reference: '', notes: '' });
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setFormData(expense);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">المصروفات</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gold text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          إضافة مصروف
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">{editingExpense ? 'تعديل المصروف' : 'إضافة مصروف جديد'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <label className="block text-sm font-medium mb-1">نوع المصروف</label>
              <input
                type="text"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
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
              <label className="block text-sm font-medium mb-1">طريقة الدفع</label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              >
                <option value="">اختر طريقة الدفع</option>
                <option value="نقدي">نقدي</option>
                <option value="تحويل">تحويل</option>
                <option value="شيك">شيك</option>
                <option value="بطاقة ائتمان">بطاقة ائتمان</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">المرجع</label>
              <input
                type="text"
                value={formData.reference}
                onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">ملاحظات</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                rows={3}
              />
            </div>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn bg-green-500 hover:bg-green-600">
                {editingExpense ? 'تحديث' : 'إضافة'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingExpense(null);
                  setFormData({ date: '', type: '', amount: 0, paymentMethod: '', reference: '', notes: '' });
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
                <th className="px-4 py-2 text-right">التاريخ</th>
                <th className="px-4 py-2 text-right">نوع المصروف</th>
                <th className="px-4 py-2 text-right">المبلغ</th>
                <th className="px-4 py-2 text-right">طريقة الدفع</th>
                <th className="px-4 py-2 text-right">المرجع</th>
                <th className="px-4 py-2 text-right">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id} className="border-t">
                  <td className="px-4 py-2">{expense.date}</td>
                  <td className="px-4 py-2">{expense.type}</td>
                  <td className="px-4 py-2">{expense.amount} ريال</td>
                  <td className="px-4 py-2">{expense.paymentMethod}</td>
                  <td className="px-4 py-2">{expense.reference}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleEdit(expense)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id)}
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

export default Expenses;