import Image from 'next/image'

export default function CarCard({ car, onClick }) {
  const categoryColors = {
    Indian: 'bg-green-500/20 text-green-400',
    Premium: 'bg-blue-500/20 text-blue-400',
    Luxury: 'bg-purple-500/20 text-purple-400',
  }

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-secondary/50 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-accent/50 transition-all duration-300 shadow-xl"
    >
      <div className="relative aspect-[16/10] bg-gradient-to-br from-secondary to-primary overflow-hidden">
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[car.category]}`}>
            {car.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-baseline justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-white">{car.make} {car.model}</h3>
          <span className="text-accent font-semibold">{car.price}</span>
        </div>
        <p className="text-gray-400 text-sm mb-4">{car.color}</p>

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
          <span className="text-xs text-blue-400 font-medium flex items-center gap-1">
            ✨ VR 3D Explorer
          </span>
          <button className="text-accent text-sm font-medium hover:text-white transition-colors flex items-center gap-1">
            Explore 3D →
          </button>
        </div>
      </div>
    </div>
  )
}
