import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (keyword) params.set('search', keyword)
    if (location) params.set('location', location)
    navigate(`/jobs?${params.toString()}`)
  }

  return (
    <section className="bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Find Your Dream Job <span className="text-green-200">Today</span>
        </h1>
        <p className="text-green-100 text-lg mb-10 max-w-2xl mx-auto">
          Browse top companies' job listings and find your dream job.
        </p>

        <form onSubmit={handleSearch} className="bg-white rounded-xl p-2 flex flex-col md:flex-row gap-2 max-w-3xl mx-auto shadow-xl">
          <div className="flex-1 flex items-center gap-2 px-4">
            <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Job title or keyword" className="w-full py-3 text-gray-700 outline-none text-sm" />
          </div>
          <div className="hidden md:block w-px bg-gray-200" />
          <div className="flex-1 flex items-center gap-2 px-4">
            <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="w-full py-3 text-gray-700 outline-none text-sm" />
          </div>
          <button type="submit" className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-sm hover:bg-green-700 transition-colors whitespace-nowrap">
            Search
          </button>
        </form>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-green-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">10K+</p>
            <p className="text-sm">Active Jobs</p>
          </div>
          <div className="w-px h-10 bg-green-400/40 hidden md:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">500+</p>
            <p className="text-sm">Companies</p>
          </div>
          <div className="w-px h-10 bg-green-400/40 hidden md:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">5K+</p>
            <p className="text-sm">Job Seekers</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero