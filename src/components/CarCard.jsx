export default function CarCard({ car, onClick }) {
  const categoryColors = {
    Indian: 'bg-green-500/20 text-green-400',
    Premium: 'bg-blue-500/20 text-blue-400',
    Luxury: 'bg-purple-500/20 text-purple-400',
  }

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-secondary/50 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-accent/50 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-secondary to-primary">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-24 h-24 text-white/10 group-hover:text-white/20 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 16a2 2 0 01-2 2H7a2 2 0 01-2-2v-6a2 2 0 012-2h2m2 0h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6a2 2 0 012-2h2m0 0a2 2 0 012-2h6a2 2 0 012 2v6m-6-6a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 10v.01M12 15v.01" />
          </svg>
        </div>
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[car.category]}`}>
            {car.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-baseline justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-white">{car.make}</h3>
          <span className="text-accent font-semibold">{car.price}</span>
        </div>
        <p className="text-gray-400 text-lg mb-4">{car.model}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <span className="text-xs text-gray-500 block mb-1">Mileage</span>
            <span className="text-sm font-medium text-white">{car.mileage}</span>
          </div>
          <div>
            <span className="text-xs text-gray-500 block mb-1">Engine</span>
            <span className="text-sm font-medium text-white truncate block">{car.engine}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-xs text-gray-500">{car.color}</span>
          <button className="text-accent text-sm font-medium hover:text-white transition-colors">
            View in 3D →
          </button>
        </div>
      </div>
    </div>
  )
}