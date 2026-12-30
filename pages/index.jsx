import { useState, useEffect } from 'react'
import CarViewer from '../src/components/CarViewer'
import CarCard from '../src/components/CarCard'
import { IndianCarsData } from '../src/data/cars'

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
      <header className="bg-secondary/50 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">
            Indian Cars 3D Showcase
          </h1>
          <p className="text-gray-400 mt-2">Explore cars in virtual reality with interactive 3D models</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex">
          <div className="relative w-full h-full max-w-6xl max-h-[90vh] mx-auto my-8">
            <button
              onClick={handleCloseViewer}
              className="absolute top-4 right-4 z-50 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <CarViewer car={selectedCar} onClose={handleCloseViewer} />
          </div>
        </div>
      )}
    </div>
  )
}