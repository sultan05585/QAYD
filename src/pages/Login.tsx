import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

type StoredUser = {
  id: string
  fullName: string
  email: string
  password: string
  role: 'admin' | 'manager' | 'employee' | 'viewer'
  isActive: boolean
  isLocked: boolean
}

const STORAGE_KEY = 'qayd_users'

const defaultAdmin: StoredUser = {
  id: 'admin',
  fullName: 'مدير النظام',
  email: 'admin@qayd.cloud',
  password: '12345678',
  role: 'admin',
  isActive: true,
  isLocked: false,
}

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const state = location.state as { message?: string } | null
  const [error, setError] = useState(state?.message ?? '')

  const seedUsers = (): StoredUser[] => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultAdmin]))
      return [defaultAdmin]
    }
    return JSON.parse(raw) as StoredUser[]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const users = seedUsers()
    const matched = users.find((user) => user.email === email.trim())

    if (!matched) {
      setError('بيانات الدخول غير صحيحة.')
      setLoading(false)
      return
    }

    if (matched.password !== password) {
      setError('كلمة المرور غير صحيحة.')
      setLoading(false)
      return
    }

    if (matched.isLocked) {
      setError('تم إقفال الحساب من الإدارة')
      setLoading(false)
      return
    }

    if (!matched.isActive) {
      setError('الحساب غير نشط حالياً')
      setLoading(false)
      return
    }

    localStorage.setItem('user', JSON.stringify({
      id: matched.id,
      fullName: matched.fullName,
      email: matched.email,
      role: matched.role,
    }))
    localStorage.setItem('isAuthenticated', 'true')
    setLoading(false)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-soft flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gold-primary mb-2">QAYD</h1>
          <p className="text-gray-600">برنامج محاسبي عربي بسيط</p>
        </div>

        <div className="card-premium">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">تسجيل الدخول</h2>

          {error && (
            <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-right text-rose-700 ring-1 ring-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-primary transition"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-primary transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري الدخول...' : 'دخول'}
            </button>
          </form>

          <div className="mt-6 space-y-3">
            <Link to="/" className="block text-center text-blue-accent hover:text-blue-600 transition font-medium">
              العودة للرئيسية
            </Link>
            <Link to="/register" className="block text-center text-gray-600 hover:text-gold-primary transition">
              ليس لديك حساب؟ سجل الآن
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;
