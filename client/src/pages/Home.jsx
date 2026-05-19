import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import JobListing from '../components/JobListing.jsx'
import { useApp } from '../context/AppContext.jsx'
import { Link } from 'react-router-dom'

const Home = () => {
  const { jobs, loading } = useApp()
  const recentJobs = Array.isArray(jobs) ? jobs.slice(0, 6) : []

  return (
    <>
      <Hero />
      <Categories />
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Latest Jobs</h2>
            <Link to="/jobs" className="text-green-600 text-sm font-medium hover:underline">View All →</Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
            </div>
          ) : recentJobs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-400 mb-3">No jobs posted yet</p>
              <Link to="/post-job" className="text-green-600 text-sm font-medium hover:underline">Be the first to post →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentJobs.map((job) => (
                <JobListing key={job._id || job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Home