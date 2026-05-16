const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About <span className="text-green-600">SkillInk</span></h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">We are on a mission to connect talented individuals with amazing opportunities.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-8 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            SkillInk was born out of frustration with the traditional job hunting process. We believe finding a job should be as easy as scrolling through your social media feed.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Our platform uses smart matching to connect job seekers with the right companies, making the process faster, transparent, and more human.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center shadow-sm">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-500 text-sm">To make job searching effortless and hiring efficient for everyone.</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center shadow-sm">
            <div className="text-3xl mb-3">👁️</div>
            <h3 className="font-semibold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-500 text-sm">To become the most trusted job platform where skills matter more than degrees.</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center shadow-sm">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="font-semibold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-500 text-sm">Transparency, inclusivity, and continuous innovation drive everything we do.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About