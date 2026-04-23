import { useState } from 'react';

const ReceiptVoucher = () => {
  const [voucher, setVoucher] = useState({
    number: 'REC001',
    date: '2024-01-15',
    customer: 'أحمد محمد',
    amount: 5000,
    description: 'دفعة من العميل أحمد محمد',
    paymentMethod: 'نقدي'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">سند قبض</h1>
        <button
          onClick={handlePrint}
          className="bg-gold text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          طباعة
        </button>
      </div>

      <div className="card max-w-2xl mx-auto print:shadow-none print:border-none">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gold mb-2">QAYD</h2>
          <p className="text-gray-600">برنامج محاسبي عربي بسيط</p>
        </div>

        <div className="border-b-2 border-gold mb-6 pb-4">
          <h3 className="text-xl font-semibold text-center">سند قبض</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1">رقم السند:</label>
            <p className="text-lg font-semibold">{voucher.number}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">التاريخ:</label>
            <p className="text-lg font-semibold">{voucher.date}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">استلمنا من السيد/السيدة:</label>
          <p className="text-lg font-semibold border-b border-gray-300 pb-1">{voucher.customer}</p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">مبلغ وقدره:</label>
          <p className="text-lg font-semibold border-b border-gray-300 pb-1">{voucher.amount} ريال سعودي</p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">طريقة الدفع:</label>
          <p className="text-lg font-semibold border-b border-gray-300 pb-1">{voucher.paymentMethod}</p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">وذلك عن:</label>
          <p className="text-lg font-semibold border-b border-gray-300 pb-1">{voucher.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-12">
          <div className="text-center">
            <div className="border-b border-gray-400 mb-2"></div>
            <p className="text-sm">المستلم</p>
          </div>
          <div className="text-center">
            <div className="border-b border-gray-400 mb-2"></div>
            <p className="text-sm">المحاسب</p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center print:hidden">
        <button
          onClick={() => setVoucher({
            number: '',
            date: '',
            customer: '',
            amount: 0,
            description: '',
            paymentMethod: ''
          })}
          className="btn bg-blue-500 hover:bg-blue-600 mr-4"
        >
          إنشاء سند جديد
        </button>
      </div>
    </div>
  );
};

export default ReceiptVoucher;