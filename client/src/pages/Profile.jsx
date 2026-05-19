import { useState, useEffect } from 'react'
import axios from 'axios'
import { useApp } from '../context/AppContext.jsx'
import { toast } from 'react-toastify'

const Profile = () => {
  const { user, loginUser } = useApp()
  const [resumeLink, setResumeLink] = useState(user?.resume || '')

  useEffect(() => {
    if (!user) {
      toast.error('Please login first')
      return
    }
    if (user.role !== 'user') {
      toast.error('This page is for Job Seekers only')
      return
    }
  }, [user])

  const saveResume = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.put('http://localhost:5000/api/auth/profile', {
        resume: resumeLink
      }, { headers: { Authorization: `Bearer ${token}` } })
      loginUser(res.data, token)
      toast.success('Resume link saved!')
    } catch (err) {
      toast.error('Failed to save')
    }
  }

  if (!user || user.role !== 'user') return null

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>
        <div className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Resume / CV</h3>
          <p className="text-gray-500 text-sm mb-4">Add your Google Drive or any resume link below. Employers will see this when you apply.</p>
          <input type="url" value={resumeLink} onChange={(e) => setResumeLink(e.target.value)} placeholder="https://drive.google.com/file/d/..." className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm mb-4" />
          <button onClick={saveResume} className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors">Save Resume Link</button>
          {user.resume && (
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-700 text-sm font-medium">✓ Resume link saved</p>
              <a href={user.resume} target="_blank" rel="noreferrer" className="text-green-600 text-sm underline mt-1 block">View Resume</a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile