const Reports = () => {
  const reportData = {
    totalInvoices: 150000,
    totalPaid: 120000,
    totalUnpaid: 30000,
    totalExpenses: 25000,
    netResult: 95000
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">التقارير</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">إجمالي الفواتير</h3>
          <p className="text-3xl font-bold text-blue-600">{reportData.totalInvoices.toLocaleString()} ريال</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">إجمالي المدفوعات</h3>
          <p className="text-3xl font-bold text-green-600">{reportData.totalPaid.toLocaleString()} ريال</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">إجمالي المبالغ المتبقية</h3>
          <p className="text-3xl font-bold text-yellow-600">{reportData.totalUnpaid.toLocaleString()} ريال</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">إجمالي المصروفات</h3>
          <p className="text-3xl font-bold text-red-600">{reportData.totalExpenses.toLocaleString()} ريال</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">صافي الربح</h3>
          <p className="text-3xl font-bold text-purple-600">{reportData.netResult.toLocaleString()} ريال</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">ملخص التقرير المالي</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b">
            <span className="font-medium">الإيرادات الكلية:</span>
            <span className="font-bold text-green-600">{reportData.totalPaid.toLocaleString()} ريال</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="font-medium">المصروفات:</span>
            <span className="font-bold text-red-600">({reportData.totalExpenses.toLocaleString()}) ريال</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-2">
            <span className="font-semibold text-lg">صافي الربح:</span>
            <span className="font-bold text-lg text-purple-600">{reportData.netResult.toLocaleString()} ريال</span>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button className="btn bg-gold hover:bg-yellow-600 mr-4">
          تصدير PDF
        </button>
        <button className="btn bg-blue-500 hover:bg-blue-600">
          تصدير Excel
        </button>
      </div>
    </div>
  );
};

export default Reports;