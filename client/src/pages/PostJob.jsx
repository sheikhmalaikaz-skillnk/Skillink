import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const PostJob = () => {
  const { user } = useApp()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '', company: '', location: '', type: 'Full-time',
    salary: '', description: '', requirements: ''
  })

  useEffect(() => {
    if (!user || (user.role !== 'recruiter' && user.role !== 'admin')) {
      toast.error('Please login as Recruiter to post jobs')
      navigate('/login')
    }
  }, [user, navigate])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = {
        ...form,
        requirements: form.requirements.split('\n').map(r => r.trim()).filter(Boolean)
      }
      await axios.post('http://localhost:5000/api/jobs', payload)
      toast.success('Job posted successfully!')
      navigate('/admin')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Post a Job</h1>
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