import { Link } from 'react-router-dom'

const JobListing = ({ job }) => {
  if (!job) return null

  const safeTitle = job.title || 'Untitled'
  const safeCompany = job.company || 'Unknown'
  const safeLocation = job.location || 'N/A'
  const safeType = job.type || 'Full-time'
  const safeSalary = job.salary || ''
  const safeDesc = job.description || ''
  const safeId = job._id || job.id
  const isFeatured = job.isFeatured

  if (!safeId) return null

  return (
    <Link
      to={`/jobs/${safeId}`}
      className={`block bg-white rounded-xl border p-5 hover:shadow-lg transition-all group ${
        isFeatured ? 'border-green-400 ring-2 ring-green-100' : 'border-gray-100 hover:border-green-200'
      }`}
    >
      {isFeatured && (
        <span className="inline-block px-2 py-0.5 bg-green-600 text-white text-[10px] font-bold rounded mb-2 uppercase tracking-wide">
          ★ Featured
        </span>
      )}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center text-green-600 font-bold">
            {safeCompany.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-sm">
              {safeTitle}
            </h3>
            <p className="text-xs text-gray-500">{safeCompany}</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
          {safeType}
        </span>
      </div>

      <div className="flex flex-wrap gap-3 mb-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {safeLocation}
        </span>
        {safeSalary && (
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {safeSalary}
          </span>
        )}
      </div>

      {safeDesc && (
        <p className="text-gray-500 text-xs line-clamp-2">{safeDesc}</p>
      )}
    </Link>
  )
}

export default JobListing