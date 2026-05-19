import { useNavigate } from 'react-router-dom'

const categories = [
  { name: 'Technology', icon: '💻', color: 'bg-blue-50 text-blue-600' },
  { name: 'Healthcare', icon: '🏥', color: 'bg-red-50 text-red-600' },
  { name: 'Finance', icon: '💰', color: 'bg-green-50 text-green-600' },
  { name: 'Education', icon: '📚', color: 'bg-yellow-50 text-yellow-600' },
  { name: 'Marketing', icon: '📢', color: 'bg-purple-50 text-purple-600' },
  { name: 'Design', icon: '🎨', color: 'bg-pink-50 text-pink-600' },
]

const Categories = () => {
  const navigate = useNavigate()

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Search by Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => navigate(`/jobs?search=${cat.name}`)}
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all group"
            >
              <span className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${cat.color} group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </span>
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories