import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AppContext = createContext()

export const useApp = () => useContext(AppContext)

export const AppProvider = ({ children }) => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  // Fetch Jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true)
        const res = await axios.get('http://localhost:5000/api/jobs/list')
        setJobs(res.data.jobs || res.data || [])
      } catch (error) {
        console.error(error)
        setJobs([])
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [])

  // Check saved login
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        try { setUser(JSON.parse(storedUser)) } 
        catch { localStorage.removeItem('user'); localStorage.removeItem('token') }
      }
    }
  }, [])

  const loginUser = (userData, token) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', token)
  }

  const logoutUser = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AppContext.Provider value={{ jobs, setJobs, loading, user, loginUser, logoutUser }}>
      {children}
    </AppContext.Provider>
  )
}

export default AppContext