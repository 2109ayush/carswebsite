'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { IndianCarsData } from '../src/data/cars'

const brands = [
  { name: 'Mahindra', slug: 'mahindra', count: 1, color: '#DC2626', icon: '🚙' },
  { name: 'Honda', slug: 'honda', count: 1, color: '#EF4444', icon: '🚗' },
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki', count: 1, color: '#2563EB', icon: '🚗' },
  { name: 'Land Rover', slug: 'land-rover', count: 1, color: '#475569', icon: '🚙' },
  { name: 'Toyota', slug: 'toyota', count: 1, color: '#D97706', icon: '🚙' },
  { name: 'BMW', slug: 'bmw', count: 1, color: '#1D4ED8', icon: '🚗' },
  { name: 'Audi', slug: 'audi', count: 1, color: '#0284C7', icon: '🚗' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', count: 1, color: '#1E293B', icon: '🚗' },
]

export default function Home() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(148,163,184,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.03)_0%,_transparent_100%)]" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
          50% { transform: translateY(-40px) translateX(-5px); opacity: 0.3; }
          75% { transform: translateY(-20px) translateX(-10px); opacity: 0.4; }
        }
        .animate-float { animation: float ease-in-out infinite; }
      `}</style>

      {/* Hero Section */}
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Logo */}
        <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/20 flex items-center justify-center shadow-2xl">
              <span className="text-3xl">🏎️</span>
            </div>
            <div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase bg-gradient-to-r from-white via-gray-300 to-blue-400 bg-clip-text text-transparent leading-tight">
                VR Car Studio
              </h1>
              <p className="text-gray-400 font-mono text-sm tracking-widest uppercase mt-2">India Edition</p>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className={`transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl text-center leading-relaxed">
            Experience Indian & Luxury cars like never before.
            <span className="text-blue-400 font-semibold"> Explore 3D X-Ray views, </span>
            studio photography, and detailed specs — all in cinematic VR.
          </p>
        </div>

        {/* Stats */}
        <div className={`transition-all duration-1000 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid grid-cols-4 gap-6 mt-16 text-center">
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
              <p className="text-4xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">8</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Iconic Models</p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
              <p className="text-4xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">8</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Premium Brands</p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
              <p className="text-4xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">3D</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">X-Ray Engine View</p>
            </div>
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
              <p className="text-4xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">4K</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Studio Photos</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className={`transition-all duration-1000 delay-600 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link
            href="/brands"
            className="inline-flex items-center gap-3 mt-16 px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold text-lg shadow-2xl hover:from-blue-500 hover:to-blue-700 transition-all transform hover:scale-105 active:scale-95 border border-blue-400/30"
          >
            <span className="relative z-10">Explore Brands</span>
            <span className="text-2xl">→</span>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className={`transition-all duration-1000 delay-800 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="mt-20 flex flex-col items-center gap-2 text-gray-500">
            <span className="text-xs font-mono tracking-widest uppercase">Scroll to preview</span>
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </main>

      {/* Preview Carousel at bottom */}
      <section className="relative z-10 pb-20 px-6">
        <h2 className="text-2xl font-black uppercase tracking-wider mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Featured Lineup
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x scroll-snap-type-x-mandatory -mx-6 px-6">
          {IndianCarsData.map((car) => (
            <Link
              key={car.id}
              href={`/brands/${car.make.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex-shrink-0 w-72 md:w-80 snap-center group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-blue-400/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                <img
                  src={car.image}
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">{car.category}</p>
                  <h3 className="text-lg font-black text-white mt-1">{car.make} {car.model}</h3>
                  <p className="text-sm text-gray-400 mt-1">{car.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}