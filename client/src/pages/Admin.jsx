import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const Admin = () => {
  const { user, logoutUser } = useApp()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || (user.role !== 'recruiter' && user.role !== 'admin')) {
      toast.error('Access denied. Recruiter login required.')
      navigate('/login')
      return
    }
    fetchJobs()
  }, [user, navigate])

  const getHeaders = () => {
    const token = localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/jobs', { headers: getHeaders() })
      setJobs(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const deleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return
    try {
      await axios.delete(`http://localhost:5000/api/admin/jobs/${id}`, { headers: getHeaders() })
      setJobs(prev => prev.filter(j => j._id !== id))
      toast.success('Job deleted')
    } catch (err) {
      toast.error('Failed to delete')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/post-job" className="px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
              + Post New Job
            </Link>
            <button onClick={() => { logoutUser(); navigate('/login') }} className="px-5 py-2.5 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">My Posted Jobs ({jobs.length})</h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 mb-3">No jobs posted yet</p>
              <Link to="/post-job" className="text-green-600 text-sm font-medium hover:underline">Post your first job →</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Title</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Company</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Location</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Type</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {jobs.map((job) => (
                    <tr key={job._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900 text-sm">{job.title}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{job.company}</td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{job.location}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">{job.type || 'Full-time'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <button onClick={() => deleteJob(job._id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin