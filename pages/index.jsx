'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { IndianCarsData } from '../src/data/cars'

// Dynamic import for 3D background to avoid SSR issues
const Hero3DBackground = dynamic(() => import('../src/components/Hero3DBackground').then(m => m.default), {
  ssr: false,
  loading: () => <div className="absolute inset-0" />
})

const brands = [
  { name: 'Mahindra', slug: 'mahindra', count: 5, color: '#DC2626', icon: '🚙', category: 'Indian SUV & Off-Road' },
  { name: 'Honda', slug: 'honda', count: 5, color: '#EF4444', icon: '🚗', category: 'Japanese Engineering' },
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki', count: 5, color: '#2563EB', icon: '🚗', category: 'India\'s Favorite' },
  { name: 'Land Rover', slug: 'land-rover', count: 5, color: '#475569', icon: '🚙', category: 'British Luxury SUV' },
  { name: 'Toyota', slug: 'toyota', count: 5, color: '#D97706', icon: '🚙', category: 'Legendary Reliability' },
  { name: 'BMW', slug: 'bmw', count: 5, color: '#1D4ED8', icon: '🚗', category: 'Ultimate Driving Machine' },
  { name: 'Audi', slug: 'audi', count: 5, color: '#0284C7', icon: '🚗', category: 'Vorsprung durch Technik' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', count: 5, color: '#1E293B', icon: '🚗', category: 'The Best or Nothing' },
]

export default function Home() {
  const [visible, setVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [activeBrand, setActiveBrand] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const featuredCars = useMemo(() => IndianCarsData.slice(0, 8), [])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Cinematic Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(148,163,184,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.03)_0%,_transparent_100%)]" />

      {/* Motion Graphics: Moving grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(59,130,246,0.1)_1px,_transparent_1px),_linear-gradient(rgba(59,130,246,0.1)_1px,_transparent_1px)] bg-[size:80px_80px] animate-grid-move" />
      </div>

      {/* 3D Hero Background */}
      <Hero3DBackground className="absolute inset-0 pointer-events-none" />

      {/* Floating particles with brand colors */}
      <div className="absolute inset-0 pointer-events-none">
        {brands.map((brand, i) => (
          <div
            key={brand.slug}
            className="absolute w-2 h-2 rounded-full animate-float-brand"
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: brand.color,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${12 + i * 2}s`,
              boxShadow: `0 0 20px ${brand.color}, 0 0 40px ${brand.color}`,
            }}
          />
        ))}
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-30px) translateX(15px); opacity: 0.6; }
          50% { transform: translateY(-60px) translateX(-10px); opacity: 0.4; }
          75% { transform: translateY(-30px) translateX(-15px); opacity: 0.5; }
        }
        @keyframes float-brand {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.3; }
          25% { transform: translateY(-40px) translateX(20px) scale(1.2); opacity: 0.8; }
          50% { transform: translateY(-80px) translateX(-15px) scale(0.8); opacity: 0.5; }
          75% { transform: translateY(-40px) translateX(-20px) scale(1.1); opacity: 0.7; }
        }
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        .animate-float { animation: float ease-in-out infinite; }
        .animate-float-brand { animation: float-brand ease-in-out infinite; }
        .animate-grid-move { animation: grid-move linear 30s infinite; }
      `}</style>

      {/* Hero Section */}
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Logo & Title */}
        <div className={`transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/20 flex items-center justify-center shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent animate-pulse" />
              <span className="text-3xl relative z-10">🏎️</span>
            </div>
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase bg-gradient-to-r from-white via-gray-300 to-blue-400 bg-clip-text text-transparent leading-tight">
                VR Car Studio
              </h1>
              <p className="text-gray-400 font-mono text-sm tracking-widest uppercase mt-2">India Edition</p>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className={`transition-all duration-1000 delay-200 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 max-w-3xl text-center leading-relaxed">
            Experience Indian & Luxury cars like never before.
            <span className="text-blue-400 font-semibold"> Explore 3D X-Ray views, </span>
            studio photography, and detailed specs — all in cinematic VR.
          </p>
        </div>

        {/* Stats */}
        <div className={`transition-all duration-1000 delay-400 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
            <div className="relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent relative z-10">40</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1 relative z-10">Models Across Brands</p>
            </div>
            <div className="relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent relative z-10">8</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1 relative z-10">Premium Brands</p>
            </div>
            <div className="relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent relative z-10">3D</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1 relative z-10">X-Ray Engine View</p>
            </div>
            <div className="relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent relative z-10">4K</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider mt-1 relative z-10">Studio Photography</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className={`transition-all duration-1000 delay-600 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link
            href="/brands"
            className="relative inline-flex items-center gap-3 mt-16 px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold text-lg shadow-2xl hover:from-blue-500 hover:to-blue-700 transition-all transform hover:scale-105 active:scale-95 border border-blue-400/30 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            <span className="relative z-10">Explore All Brands</span>
            <span className="relative z-10 text-2xl transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className={`transition-all duration-1000 delay-800 ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="mt-20 flex flex-col items-center gap-2 text-gray-500">
            <span className="text-xs font-mono tracking-widest uppercase">Scroll to preview lineup</span>
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </main>

      {/* Preview Carousel at bottom */}
      <section className="relative z-10 pb-20 px-6">
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Featured Lineup
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x scroll-snap-type-x-mandatory -mx-6 px-6">
          {featuredCars.map((car) => (
            <Link
              key={car.id}
              href={`/brands/${car.make.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex-shrink-0 w-72 md:w-80 snap-center group relative"
              onMouseEnter={() => setActiveBrand(car.make)}
              onMouseLeave={() => setActiveBrand(null)}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-blue-400/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                <img
                  src={car.image}
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">{car.category}</p>
                  <h3 className="text-lg font-black text-white mt-1">{car.make} {car.model}</h3>
                  <p className="text-sm text-gray-400 mt-1">{car.price}</p>
                </div>
                {/* Brand color accent bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-transparent to-transparent transition-all duration-300 group-hover:from-brandColor group-hover:via-brandColor group-hover:to-brandColor"
                  style={{ '--brandColor': car.brandColor || '#3B82F6' }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brands Quick Access Section */}
      <section className="relative z-10 pb-24 px-6" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(15,23,42,0.5) 100%)' }}>
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent text-center">
          Choose Your Brand
        </h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          Click any brand to enter their immersive showroom with 5 distinct models, 3D X-Ray engine views, and studio photography.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-7xl mx-auto">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 text-center transition-all duration-500 hover:border-blue-400/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] overflow-hidden"
              style={{ '--brandColor': brand.color }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-[var(--brandColor)]/10 group-hover:via-transparent group-hover:to-transparent transition-all duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-3xl transition-transform group-hover:scale-110">
                  {brand.icon}
                </div>
                <h3 className="text-lg font-black text-white mb-1">{brand.name}</h3>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{brand.category}</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white">
                  <span>{brand.count}</span>
                  <span className="text-blue-400">Models</span>
                </div>
              </div>
              {/* Brand color glow on hover */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--brandColor)] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}