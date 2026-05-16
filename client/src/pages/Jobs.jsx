import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import JobListing from '../components/JobListing.jsx'
import axios from 'axios'

const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']

const Jobs = () => {
  const [searchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [location, setLocation] = useState(searchParams.get('location') || '')
  const [type, setType] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true)
        const params = {}
        if (search) params.search = search
        if (location) params.location = location
        if (type) params.type = type

        const res = await axios.get('http://localhost:5000/api/jobs/list', { params })
        setJobs(res.data.jobs || res.data || [])
      } catch (err) {
        console.error(err)
        setJobs([])
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [search, location, type])

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Find Jobs</h1>

        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title or keyword..."
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location..."
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {jobTypes.map((t) => (
              <button
                key={t}
                onClick={() => setType(t === 'All' ? '' : t)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  (t === 'All' && !type) || type === t
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No jobs found</p>
            <p className="text-gray-300 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-6">Showing {jobs.length} jobs</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {jobs.map((job) => (
                <JobListing key={job._id || job.id} job={job} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Jobs