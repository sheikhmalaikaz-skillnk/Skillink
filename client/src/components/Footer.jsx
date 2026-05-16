import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-lg font-bold text-white">Skill<span className="text-green-400">Ink</span></span>
            </Link>
            <p className="text-sm leading-relaxed">Connecting talent with opportunity. Find your dream job or hire the best candidates.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm hover:text-green-400 transition-colors">Home</Link></li>
              <li><Link to="/jobs" className="text-sm hover:text-green-400 transition-colors">Find Jobs</Link></li>
              <li><Link to="/post-job" className="text-sm hover:text-green-400 transition-colors">Post a Job</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-green-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><span className="text-sm cursor-pointer hover:text-green-400 transition-colors">Privacy Policy</span></li>
              <li><span className="text-sm cursor-pointer hover:text-green-400 transition-colors">Terms of Service</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-xs">© {new Date().getFullYear()} SkillInk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer