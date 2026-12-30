import { useState } from 'react'
import dynamic from 'next/dynamic'
import CarCard from '../src/components/CarCard'
import { IndianCarsData } from '../src/data/cars'

// Dynamically import CarViewer with SSR disabled to prevent WebGL/window server-side errors
const CarViewer = dynamic(() => import('../src/components/CarViewer'), {
  ssr: false,
})

export default function Home() {
  const [selectedCar, setSelectedCar] = useState(null)
  const [showViewer, setShowViewer] = useState(false)

  const handleSelectCar = (car) => {
    setSelectedCar(car)
    setShowViewer(true)
  }

  const handleCloseViewer = () => {
    setShowViewer(false)
    setSelectedCar(null)
  }

  return (
    <div className="min-h-screen bg-primary text-white">
      {/* Header */}
      <header className="bg-secondary/50 backdrop-blur-sm border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">
              Indian Cars 3D Showcase
            </h1>
            <p className="text-gray-400 mt-1">Explore Indian, Premium & Luxury cars in VR 3D X-ray view</p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-300">Live VR 3D Engine Active</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-200 mb-2">Featured Collection</h2>
          <p className="text-gray-400 text-sm">Click any car to open the 3D VR Inspector and explore its engine and interior.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {IndianCarsData.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onClick={() => handleSelectCar(car)}
            />
          ))}
        </div>
      </main>

      {/* Modal Viewer */}
      {showViewer && selectedCar && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4 md:p-8">
          <div className="relative w-full h-full max-w-7xl max-h-[92vh] mx-auto">
            <CarViewer car={selectedCar} onClose={handleCloseViewer} />
          </div>
        </div>
      )}
    </div>
  )
}
