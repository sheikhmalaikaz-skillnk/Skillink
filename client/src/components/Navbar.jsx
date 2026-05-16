import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { user, logoutUser } = useApp()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/jobs', label: 'Find Jobs' },
    { to: '/post-job', label: 'Post a Job' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Skill<span className="text-green-600">Ink</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(link.to) ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'}`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {(user.role === 'recruiter' || user.role === 'admin') && (
                  <Link to="/admin" className="text-sm font-medium text-purple-600 hover:text-purple-700">Dashboard</Link>
                )}
                {user.role === 'user' && (
                  <Link to="/jobs" className="text-sm font-medium text-blue-600 hover:text-blue-700">My Applications</Link>
                )}
                <button onClick={logoutUser} className="text-sm font-medium text-gray-600 hover:text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-green-600">Login</Link>
                <Link to="/register" className="px-5 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">Sign Up</Link>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-600">
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)} className={`block px-4 py-3 rounded-lg text-sm font-medium ${isActive(link.to) ? 'text-green-600 bg-green-50' : 'text-gray-600'}`}>
              {link.label}
            </Link>
          ))}
          <hr className="my-2" />
          {user ? (
            <>
              {(user.role === 'recruiter' || user.role === 'admin') && (
                <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm font-medium text-purple-600">Dashboard</Link>
              )}
              <button onClick={() => { logoutUser(); setIsOpen(false) }} className="block w-full text-left px-4 py-3 text-sm text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm text-gray-600">Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm text-white bg-green-600 rounded-lg text-center mt-1">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar