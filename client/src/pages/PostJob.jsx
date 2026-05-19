import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const PostJob = () => {
  const { user, openLogin } = useApp()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '', company: '', location: '', type: 'Full-time',
    salary: '', description: '', requirements: '', isFeatured: false,
  })

  useEffect(() => {
    if (!user || (user.role !== 'recruiter' && user.role !== 'admin')) {
      openLogin('/post-job')
    }
  }, [user, navigate, openLogin])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.isFeatured && user?.plan !== 'pro' && user?.plan !== 'enterprise') {
      toast.error('Upgrade to Pro for featured jobs')
      return
    }
    setLoading(true)
    try {
      const payload = { ...form, requirements: form.requirements.split('\n').map(r => r.trim()).filter(Boolean) }
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:5000/api/jobs', payload, { headers: { Authorization: `Bearer ${token}` } })
      toast.success(form.isFeatured ? 'Featured job posted!' : 'Job posted!')
      navigate('/admin')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  const isPro = user.plan === 'pro' || user.plan === 'enterprise'

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Post a Job</h1>

        {isPro ? (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <span className="text-2xl">👑</span>
            <div>
              <p className="text-purple-800 font-semibold text-sm">Pro Plan Active</p>
              <p className="text-purple-600 text-xs">You can post featured jobs at the top</p>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <p className="text-yellow-800 font-semibold text-sm">Free Plan</p>
                <p className="text-yellow-600 text-xs">Upgrade for featured jobs</p>
              </div>
            </div>
            <button onClick={() => navigate('/pricing')} className="px-4 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700">Upgrade</button>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="e.g. Senior Frontend Developer" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                <input type="text" name="company" value={form.company} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="Company name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input type="text" name="location" value={form.location} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="e.g. Lahore" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                <select name="type" value={form.type} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm">
                  <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option><option>Freelance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
                <input type="text" name="salary" value={form.salary} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm" placeholder="e.g. Rs 50k - 80k" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={6} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm resize-none" placeholder="Describe the role..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements <span className="text-gray-400">(one per line)</span></label>
              <textarea name="requirements" value={form.requirements} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm resize-none" placeholder={"3+ years experience\nReact knowledge"} />
            </div>
            <div className={`p-4 rounded-lg border-2 ${isPro ? 'border-purple-200 bg-purple-50' : 'border-gray-200 bg-gray-50 opacity-50'}`}>
              <label className={`flex items-center gap-3 cursor-${isPro ? 'pointer' : 'not-allowed'}`}>
                <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} disabled={!isPro} className="w-5 h-5 text-green-600 rounded" />
                <div>
                  <p className="font-medium text-sm text-gray-900">⭐ Featured Job</p>
                  <p className="text-xs text-gray-500">{isPro ? 'Appears at the top with special badge' : 'Pro plan only'}</p>
                </div>
              </label>
            </div>
            <div className="flex gap-4">
              <button type="submit" disabled={loading} className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold text-sm hover:bg-green-700 disabled:opacity-50">{loading ? 'Posting...' : 'Post Job'}</button>
              <button type="button" onClick={() => navigate(-1)} className="px-8 py-3 rounded-lg text-sm text-gray-600 bg-gray-100 hover:bg-gray-200">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default PostJob