import { Link } from 'react-router-dom';

const LandingPage = () => {
  const dashboardStats = [
    { label: 'إجمالي الفواتير', value: '1,250,000 ريال', color: 'text-blue-600' },
    { label: 'المدفوع', value: '980,000 ريال', color: 'text-green-600' },
    { label: 'المتبقي', value: '270,000 ريال', color: 'text-yellow-600' },
    { label: 'المصروفات', value: '185,000 ريال', color: 'text-red-600' },
  ];

  const features = [
    {
      title: 'سهولة الاستخدام',
      description: 'واجهة بسيطة وسهلة مصممة لرجال الأعمال، بدون تعقيدات',
      icon: '✨',
    },
    {
      title: 'محاسبة شاملة',
      description: 'إدارة متكاملة للفواتير والعملاء والمصروفات والأرصدة',
      icon: '📊',
    },
    {
      title: 'تقارير مفصلة',
      description: 'تقارير مالية شاملة وفورية لاتخاذ القرارات',
      icon: '📈',
    },
    {
      title: 'آمن وموثوق',
      description: 'حماية عالية لبيانات نشاطك التجاري',
      icon: '🔒',
    },
    {
      title: 'سندات محترفة',
      description: 'إنشاء وطباعة سندات قبض وصرف احترافية',
      icon: '📋',
    },
    {
      title: 'سرعة فائقة',
      description: 'نظام خفيف وسريع يعمل بكفاءة عالية',
      icon: '⚡',
    },
  ];

  const plans = [
    {
      name: 'الخطة الأساسية',
      price: 'مجاني',
      description: 'مثالي للمتاجر والمكاتب الصغيرة',
      features: ['عملاء غير محدودين', 'فواتير غير محدودة', 'تقارير أساسية'],
    },
    {
      name: 'الخطة المتقدمة',
      price: 'قريباً',
      description: 'لتوسع نشاطك التجاري',
      features: ['جميع المميزات الأساسية', 'تقارير متقدمة', 'دعم أولوي'],
      featured: true,
    },
    {
      name: 'الخطة الاحترافية',
      price: 'قريباً',
      description: 'للمؤسسات والشركات الكبيرة',
      features: ['جميع المميزات', 'API متقدمة', 'دعم فني على مدار الساعة'],
    },
  ];

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-premium-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gold-primary">QAYD</h1>
          </div>
          <div className="hidden md:flex space-x-8 space-x-reverse items-center">
            <a href="#features" className="text-gray-600 hover:text-gold-primary transition">المميزات</a>
            <a href="#pricing" className="text-gray-600 hover:text-gold-primary transition">الأسعار</a>
            <a href="#about" className="text-gray-600 hover:text-gold-primary transition">من نحن</a>
          </div>
          <div className="flex gap-3 space-x-reverse">
            <Link to="/login" className="btn-outline hidden md:block">
              دخول
            </Link>
            <Link to="/register" className="btn-primary">
              ابدأ مجاناً
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold-light rounded-full opacity-40 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-soft rounded-full opacity-30 blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gold-light rounded-full mb-6">
              <span className="text-gold-primary font-semibold text-sm">النسخة الأولى - مجانية تماماً</span>
            </div>
            <h1 className="heading-title">
              برنامج محاسبي عربي <span className="text-gold-primary">بسيط وموثوق</span>
            </h1>
            <p className="heading-subtitle">
              إدارة محاسبة نشاطك التجاري بسهولة - فواتير، عملاء، مصروفات، وتقارير شاملة في مكان واحد
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register" className="btn-primary">
              ابدأ مجاناً الآن
            </Link>
            <Link to="/dashboard" className="btn-secondary">
              عرض النظام
            </Link>
          </div>

          {/* Hero Image/Preview */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
            <div className="bg-gradient-to-b from-blue-soft to-gold-light rounded-2xl p-8 shadow-premium-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="py-4">
                  <div className="text-3xl font-bold text-gold-primary">٣٠٠٠+</div>
                  <p className="text-gray-600 text-sm">مستخدم فعال</p>
                </div>
                <div className="py-4">
                  <div className="text-3xl font-bold text-gold-primary">مليون+</div>
                  <p className="text-gray-600 text-sm">فاتورة</p>
                </div>
                <div className="py-4">
                  <div className="text-3xl font-bold text-gold-primary">٩٩.٩٪</div>
                  <p className="text-gray-600 text-sm">توفر الخدمة</p>
                </div>
                <div className="py-4">
                  <div className="text-3xl font-bold text-gold-primary">٠ ر.س</div>
                  <p className="text-gray-600 text-sm">تكلفة البدء</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-title">مميزات قوية</h2>
            <p className="heading-subtitle">كل ما تحتاجه لإدارة حسابات نشاطك بكفاءة واحترافية</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-premium group">
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-title mb-6">لوحة تحكم شاملة</h2>
              <p className="text-gray-600 text-lg mb-6">رؤية شاملة وفورية لحالة نشاطك المالي في مكان واحد</p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">ملخص مالي شامل ومحدث فوراً</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">الفواتير والمصروفات الأخيرة</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">إجراءات سريعة لأهم العمليات</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تصميم بديهي وسهل الاستخدام</span>
                </li>
              </ul>
              <Link to="/dashboard" className="btn-primary">
                شاهد لوحة التحكم
              </Link>
            </div>
            <div className="card-premium">
              <div className="space-y-4">
                {dashboardStats.map((stat, idx) => (
                  <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Invoices Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 card-premium">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-900">INV-2024-001</p>
                    <p className="text-sm text-gray-600">أحمد محمد - 2024/01/15</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">مدفوعة</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-900">INV-2024-002</p>
                    <p className="text-sm text-gray-600">فاطمة علي - 2024/01/14</p>
                  </div>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">جزئي</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-900">INV-2024-003</p>
                    <p className="text-sm text-gray-600">خالد حسن - 2024/01/13</p>
                  </div>
                  <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">مستحقة</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="heading-title mb-6">إدارة الفواتير</h2>
              <p className="text-gray-600 text-lg mb-6">أنشئ وأدر فواتيرك بكل سهولة مع حسابات تلقائية ودقيقة</p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">إنشاء فواتير احترافية بضغطة زر</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">حسابات تلقائية للمبالغ والفروقات</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تتبع حالة الدفع (مدفوعة، جزئي، مستحقة)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">طباعة واستخراج PDF فوري</span>
                </li>
              </ul>
              <Link to="/invoices" className="btn-primary">
                أدر الفواتير
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-title mb-6">إدارة العملاء</h2>
              <p className="text-gray-600 text-lg mb-6">احفظ بيانات عملائك وتابع أرصدتهم بكل سهولة</p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">قاعدة بيانات عملاء منظمة</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تتبع أرصدة وديون العملاء</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">البحث السريع والتصفية</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">إضافة ملاحظات وتفاصيل اتصال</span>
                </li>
              </ul>
              <Link to="/customers" className="btn-primary">
                أدر العملاء
              </Link>
            </div>
            <div className="card-premium">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">أحمد محمد</p>
                    <p className="text-sm text-gray-600">0501234567 • الرياض</p>
                  </div>
                  <span className="font-bold text-blue-600">+5,000 ر.س</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">فاطمة علي</p>
                    <p className="text-sm text-gray-600">0507654321 • جدة</p>
                  </div>
                  <span className="font-bold text-green-600">+3,000 ر.س</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">خالد حسن</p>
                    <p className="text-sm text-gray-600">0509876543 • الدمام</p>
                  </div>
                  <span className="font-bold text-purple-600">+8,000 ر.س</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 card-premium">
              <div className="space-y-6">
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">الإيرادات الإجمالية</span>
                    <span className="text-2xl font-bold text-green-600">1,250,000 ر.س</span>
                  </div>
                  <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">المصروفات الإجمالية</span>
                    <span className="text-2xl font-bold text-red-600">185,000 ر.س</span>
                  </div>
                  <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full" style={{width: '15%'}}></div>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-gold-light to-gold-primary rounded-lg">
                  <span className="text-gray-600">صافي الربح</span>
                  <p className="text-3xl font-bold text-gray-900">1,065,000 ر.س</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="heading-title mb-6">تقارير مالية شاملة</h2>
              <p className="text-gray-600 text-lg mb-6">احصل على تقارير مالية مفصلة وفورية لاتخاذ القرارات</p>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">ملخص مالي شامل (إيرادات، مصروفات، صافي)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تقارير الفواتير المدفوعة والمستحقة</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تفصيل المصروفات حسب النوع</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-gold-primary font-bold">✓</span>
                  <span className="text-gray-700">تصدير إلى PDF و Excel</span>
                </li>
              </ul>
              <Link to="/reports" className="btn-primary">
                اعرض التقارير
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Free Plan Benefits Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-title">مميزات الخطة المجانية</h2>
            <p className="heading-subtitle">استمتع بكل هذه المميزات بدون دفع أي مبلغ</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-premium">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">عملاء غير محدودين</h3>
              <p className="text-gray-600">أضف عدد لا محدود من العملاء وأدر علاقاتك معهم</p>
            </div>
            <div className="card-premium">
              <div className="text-3xl mb-3">📝</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">فواتير غير محدودة</h3>
              <p className="text-gray-600">أنشئ وأرسل عدد لا محدود من الفواتير الاحترافية</p>
            </div>
            <div className="card-premium">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">تتبع المصروفات</h3>
              <p className="text-gray-600">سجل وصنف جميع مصروفات نشاطك التجاري</p>
            </div>
            <div className="card-premium">
              <div className="text-3xl mb-3">📈</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">تقارير أساسية</h3>
              <p className="text-gray-600">احصل على تقارير مالية شاملة ودقيقة</p>
            </div>
            <div className="card-premium">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">سندات قبض وصرف</h3>
              <p className="text-gray-600">أنشئ واطبع سندات احترافية بسهولة</p>
            </div>
            <div className="card-premium">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">سرعة عالية</h3>
              <p className="text-gray-600">نظام خفيف وسريع يعمل على جميع الأجهزة</p>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-gold-light to-gold-primary rounded-2xl text-center">
            <p className="text-gray-900 mb-4">لا توجد رسوم إخفية، لا توجد بطاقة ائتمان مطلوبة</p>
            <Link to="/register" className="btn-primary bg-white text-gold-primary hover:bg-gray-50">
              ابدأ مجاناً الآن - بدون تسجيل بطاقة
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-title">خطط بسيطة وشفافة</h2>
            <p className="heading-subtitle">ابدأ مجاناً واختر الخطة المناسبة لنموك</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`card-premium ${plan.featured ? 'ring-2 ring-gold-primary relative md:scale-105' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gold-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    الأكثر شهرة
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-8 py-6 border-y border-gray-200">
                  <div className="text-4xl font-bold text-gold-primary">{plan.price}</div>
                  {plan.price !== 'مجاني' && plan.price !== 'قريباً' && (
                    <p className="text-gray-600 text-sm mt-2">شهرياً</p>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <span className="text-gold-primary mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={plan.featured ? 'btn-primary w-full' : 'btn-outline w-full'}
                  disabled={plan.price === 'قريباً'}
                >
                  {plan.price === 'قريباً' ? 'قريباً' : 'اختر هذه الخطة'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-dark-bg to-gray-900 text-white rounded-3xl mx-4 md:mx-0">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">هل أنت مستعد للبدء؟</h2>
          <p className="text-xl text-gray-300 mb-8">انضم إلى آلاف المستخدمين الذين يثقون بـ QAYD في إدارة حساباتهم</p>
          <Link to="/register" className="btn-primary">
            ابدأ الآن - مجاناً
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-gold-primary mb-4">QAYD</h3>
              <p className="text-gray-600">برنامج محاسبي عربي بسيط وموثوق</p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">المنتج</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#features" className="hover:text-gold-primary transition">المميزات</a></li>
                <li><a href="#pricing" className="hover:text-gold-primary transition">الأسعار</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">الشركة</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gold-primary transition">من نحن</a></li>
                <li><a href="#" className="hover:text-gold-primary transition">التواصل</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">قانوني</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gold-primary transition">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-gold-primary transition">شروط الاستخدام</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-8 text-center text-gray-600">
            <p>&copy; ٢٠٢٤ QAYD. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;