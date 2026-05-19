import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const Admin = () => {
  const { user, logoutUser } = useApp()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [payments, setPayments] = useState([])
  const [applications, setApplications] = useState([])
  const [pendingCount, setPendingCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('jobs')

  useEffect(() => {
    if (!user || (user.role !== 'recruiter' && user.role !== 'admin')) {
      toast.error('Access denied. Recruiter login required.')
      navigate('/login')
      return
    }
    fetchData()
  }, [user, navigate])

  const getHeaders = () => {
    const token = localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const fetchData = async () => {
    try {
      const [jobsRes, payRes, appRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/jobs', { headers: getHeaders() }),
        axios.get('http://localhost:5000/api/payments/all', { headers: getHeaders() }),
        axios.get('http://localhost:5000/api/admin/applications', { headers: getHeaders() }),
      ])
      setJobs(jobsRes.data)
      setPayments(payRes.data)
      setApplications(appRes.data)
      setPendingCount(payRes.data.filter(p => p.status === 'pending').length)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this job?')) return
    try {
      await axios.delete(`http://localhost:5000/api/admin/jobs/${id}`, { headers: getHeaders() })
      setJobs(prev => prev.filter(j => j._id !== id))
      toast.success('Job deleted')
      fetchData()
    } catch (err) { toast.error('Failed to delete') }
  }

  const approvePayment = async (id) => {
    if (!window.confirm('Approve this payment?')) return
    try {
      await axios.put(`http://localhost:5000/api/payments/approve/${id}`, {}, { headers: getHeaders() })
      toast.success('Payment approved! Plan activated.')
      fetchData()
    } catch (err) { toast.error('Failed to approve') }
  }

  const rejectPayment = async (id) => {
    if (!window.confirm('Reject this payment?')) return
    try {
      await axios.put(`http://localhost:5000/api/payments/reject/${id}`, {}, { headers: getHeaders() })
      toast.success('Payment rejected.')
      fetchData()
    } catch (err) { toast.error('Failed to reject') }
  }

  const tabs = [
    { key: 'jobs', label: 'My Jobs', count: jobs.length },
    { key: 'applications', label: 'Applications', count: applications.length },
    { key: 'payments', label: 'Payments', count: pendingCount > 0 ? pendingCount : null },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/post-job" className="px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">+ Post New Job</Link>
            <button onClick={() => { logoutUser(); navigate('/login') }} className="px-5 py-2.5 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Logout</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${activeTab === tab.key ? 'bg-green-600 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
              {tab.label}
              {tab.count !== null && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-green-500 text-white' : tab.key === 'payments' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">My Posted Jobs ({jobs.length})</h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-16"><div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" /></div>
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
                      <tr key={job._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900 text-sm">{job.title}</td>
                        <td className="px-6 py-4 text-gray-600 text-sm">{job.company}</td>
                        <td className="px-6 py-4 text-gray-600 text-sm">{job.location}</td>
                        <td className="px-6 py-4"><span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">{job.type || 'Full-time'}</span></td>
                        <td className="px-6 py-4"><button onClick={() => deleteJob(job._id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Applications on My Jobs ({applications.length})</h2>
            </div>
            {applications.length === 0 ? (
              <div className="text-center py-16"><p className="text-gray-400">No applications yet</p></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Applicant</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Email</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Job Title</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Company</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {applications.map((app) => (
                      <tr key={app._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900 text-sm">{app.user?.name || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-500 text-xs">{app.user?.email || '-'}</td>
                        <td className="px-6 py-4 text-gray-900 text-sm">{app.job?.title || '-'}</td>
                        <td className="px-6 py-4 text-gray-600 text-sm">{app.job?.company || '-'}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded ${
                            app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                            app.status === 'shortlisted' ? 'bg-blue-50 text-blue-700' :
                            'bg-red-50 text-red-700'
                          }`}>{app.status}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-xs">{app.createdAt ? new Date(app.createdAt).toLocaleDateString() : '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Payment Verifications</h2>
            </div>
            {payments.length === 0 ? (
              <div className="text-center py-16"><p className="text-gray-400">No payments yet</p></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">User</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Plan</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Method</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Transaction ID</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {payments.map((p) => (
                      <tr key={p._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-900 text-sm">{p.userName}</p>
                          <p className="text-gray-400 text-xs">{p.userEmail}</p>
                        </td>
                        <td className="px-6 py-4"><span className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded uppercase">{p.plan}</span></td>
                        <td className="px-6 py-4 font-medium text-gray-900 text-sm">Rs {p.amount}</td>
                        <td className="px-6 py-4 text-gray-600 text-sm">{p.method}</td>
                        <td className="px-6 py-4 text-gray-600 text-xs font-mono">{p.transactionId}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded ${
                            p.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                            p.status === 'approved' ? 'bg-green-50 text-green-700' :
                            'bg-red-50 text-red-700'
                          }`}>{p.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          {p.status === 'pending' && (
                            <div className="flex gap-2">
                              <button onClick={() => approvePayment(p._id)} className="px-3 py-1 bg-green-600 text-white text-xs font-medium rounded hover:bg-green-700">Approve</button>
                              <button onClick={() => rejectPayment(p._id)} className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded hover:bg-red-700">Reject</button>
                            </div>
                          )}
                          {p.status === 'approved' && <span className="text-green-600 text-xs">✓ Done</span>}
                          {p.status === 'rejected' && <span className="text-red-600 text-xs">✗ Rejected</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin