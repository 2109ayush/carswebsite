import { useState } from 'react'
import dynamic from 'next/dynamic'
import { IndianCarsData } from '../src/data/cars'

const CarViewer = dynamic(() => import('../src/components/CarViewer'), { ssr: false })

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const currentCar = IndianCarsData[currentIndex]

  const nextCar = () => setCurrentIndex((prev) => (prev + 1) % IndianCarsData.length)
  const prevCar = () => setCurrentIndex((prev) => (prev - 1 + IndianCarsData.length) % IndianCarsData.length)

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between overflow-hidden">
      {/* Cinematic Header */}
      <header className="px-10 py-6 flex justify-between items-center z-10 border-b border-white/10 backdrop-blur-md bg-black/50">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-gradient-to-r from-silver to-white rounded-full animate-pulse" />
          <h1 className="text-2xl font-black tracking-widest uppercase bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
            VR Car Studio India
          </h1>
        </div>
        <div className="text-sm font-mono text-gray-400">
          0{currentIndex + 1} / 0{IndianCarsData.length}
        </div>
      </header>

      {/* Main Big Screen Showcase */}
      <main className="flex-1 relative flex items-center justify-center p-6">
        <div className="w-full max-w-6xl h-[70vh] relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-gray-950 via-black to-gray-900 shadow-2xl">
          <CarViewer car={currentCar} onClose={() => {}} />
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevCar}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 text-white z-40 transition-transform active:scale-90"
        >
          ←
        </button>
        <button
          onClick={nextCar}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 text-white z-40 transition-transform active:scale-90"
        >
          →
        </button>
      </main>

      {/* Footer Thumbnails Selector */}
      <footer className="px-10 py-6 border-t border-white/10 bg-black/80 flex items-center justify-center gap-4 overflow-x-auto">
        {IndianCarsData.map((car, idx) => (
          <button
            key={car.id}
            onClick={() => setCurrentIndex(idx)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              currentIndex === idx
                ? 'bg-gradient-to-r from-gray-200 to-gray-400 text-black shadow-lg scale-105'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            {car.make} {car.model}
          </button>
        ))}
      </footer>
    </div>
  )
}
