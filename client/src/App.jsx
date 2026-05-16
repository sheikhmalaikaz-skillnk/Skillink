import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AccessibilityPanel from './components/AccessibilityPanel.jsx'
import Home from './pages/Home.jsx'
import Jobs from './pages/Jobs.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import PostJob from './pages/PostJob.jsx'
import JobDetail from './pages/JobDetail.jsx'
import Admin from './pages/Admin.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import Pricing from './pages/Pricing.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <AccessibilityPanel />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  )
}

export default App