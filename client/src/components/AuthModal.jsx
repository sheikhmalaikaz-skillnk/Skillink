import { useState } from 'react'
import axios from 'axios'
import { useApp } from '../context/AppContext.jsx'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { HiX } from 'react-icons/hi'

const AuthModal = () => {
  const { showAuthModal, authModalTab, setAuthModalTab, authRedirect, closeAuthModal, loginUser } = useApp()
  const navigate = useNavigate()

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // Register state
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirm, setRegConfirm] = useState('')
  const [regRole, setRegRole] = useState('user')
  const [regLoading, setRegLoading] = useState(false)

  if (!showAuthModal) return null

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email: loginEmail, password: loginPassword })
      const userData = res.data
      loginUser(userData, userData.token)

      if (userData.role === 'recruiter' || userData.role === 'admin') {
        toast.success('Welcome to Dashboard!')
        if (authRedirect) navigate(authRedirect)
        else navigate('/admin')
      } else {
        toast.success('Login successful!')
        if (authRedirect) navigate(authRedirect)
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    if (regPassword !== regConfirm) { toast.error('Passwords do not match'); return }
    if (regPassword.length < 6) { toast.error('Password must be at least 6 characters'); return }

    setRegLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: regName, email: regEmail, password: regPassword, role: regRole,
      })
      const userData = res.data
      loginUser(userData, userData.token)

      if (userData.role === 'recruiter') {
        toast.success('Recruiter account created!')
        navigate('/admin')
      } else {
        toast.success('Account created successfully!')
        if (authRedirect) navigate(authRedirect)
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setRegLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4" onClick={closeAuthModal}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="relative bg-green-600 px-8 py-6">
          <button onClick={closeAuthModal} className="absolute top-3 right-3 text-white/80 hover:text-white">
            <HiX size={24} />
          </button>
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <h2 className="text-xl font-bold text-white">
              {authModalTab === 'login' ? 'Welcome Back' : 'Join SkillInk'}
            </h2>
            <p className="text-green-100 text-sm mt-1">
              {authModalTab === 'login' ? 'Sign in to continue' : 'Create your free account'}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setAuthModalTab('login')}
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${authModalTab === 'login' ? 'text-green-600 border-b-2 border-green-600 bg-green-50/50' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthModalTab('register')}
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${authModalTab === 'register' ? 'text-green-600 border-b-2 border-green-600 bg-green-50/50' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Sign Up
          </button>
        </div>

        {/* Body */}
        <div className="p-8">
          {/* LOGIN FORM */}
          {authModalTab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="Enter password" />
              </div>
              <button type="submit" disabled={loginLoading} className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors disabled:opacity-50">
                {loginLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {authModalTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Role Selector */}
              <div className="flex gap-3 mb-2">
                <button type="button" onClick={() => setRegRole('user')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${regRole === 'user' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  👤 Job Seeker
                </button>
                <button type="button" onClick={() => setRegRole('recruiter')} className={`flex-1 py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${regRole === 'recruiter' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  🏢 Recruiter
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" value={regName} onChange={(e) => setRegName(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="Min 6 characters" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input type="password" value={regConfirm} onChange={(e) => setRegConfirm(e.target.value)} required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="Re-enter password" />
              </div>
              <button type="submit" disabled={regLoading} className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors disabled:opacity-50">
                {regLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthModal