'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const Brands3DBackground = dynamic(() => import('../../src/components/Brands3DBackground').then(m => m.default), {
  ssr: false,
  loading: () => <div className="absolute inset-0" />
})

const brands = [
  { name: 'Mahindra', slug: 'mahindra', models: ['Thar', 'XUV700', 'Scorpio-N', 'Bolero', 'XUV300'], color: '#DC2626', icon: '🚙', category: 'Indian SUV & Off-Road Legend' },
  { name: 'Honda', slug: 'honda', models: ['City', 'Amaze', 'Elevate', 'Jazz', 'WR-V'], color: '#EF4444', icon: '🚗', category: 'Japanese Engineering Excellence' },
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki', models: ['Brezza', 'Swift', 'Baleno', 'Grand Vitara', 'Ertiga'], color: '#2563EB', icon: '🚗', category: "India's Most Trusted Brand" },
  { name: 'Land Rover', slug: 'land-rover', models: ['Range Rover Velar', 'Range Rover Sport', 'Range Rover Evoque', 'Discovery Sport', 'Defender'], color: '#475569', icon: '🚙', category: 'British Luxury SUV Heritage' },
  { name: 'Toyota', slug: 'toyota', models: ['Fortuner', 'Innova Crysta', 'Hyryder', 'Camry', 'Glanza'], color: '#D97706', icon: '🚙', category: 'Legendary Reliability & Durability' },
  { name: 'BMW', slug: 'bmw', models: ['X5', 'X3', 'X7', 'X1', '3 Series'], color: '#1D4ED8', icon: '🚗', category: 'The Ultimate Driving Machine' },
  { name: 'Audi', slug: 'audi', models: ['Q7', 'Q5', 'Q8', 'Q3', 'A6'], color: '#0284C7', icon: '🚗', category: 'Vorsprung durch Technik' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', models: ['GLE', 'GLC', 'GLS', 'GLA', 'E-Class'], color: '#1E293B', icon: '🚗', category: 'The Best or Nothing' },
]

export default function BrandsPage() {
  const [visible, setVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Global styles for animations - using style tag instead of style jsx
  const globalStyles = (
    <style dangerouslySetInnerHTML={{
      __html: `
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
        .animate-grid-move { animation: grid-move linear 40s infinite; }
        @keyframes dash {
          to { stroke-dashoffset: -12; }
        }
        .animate-dash { animation: dash 1s linear infinite; }
      `
    }} />
  )

  return (
    <>
      {globalStyles}
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(148,163,184,0.15)_0%,_transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.03)_0%,_transparent_100%)]" />

        {/* Motion Graphics: Moving grid with brand colors */}
        <div className="absolute inset-0 pointer-events-none opacity-15" style={{ transform: `translateY(${scrollY * 0.2}px)` }}>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(59,130,246,0.1)_1px,_transparent_1px),_linear-gradient(rgba(59,130,246,0.1)_1px,_transparent_1px)] bg-[size:100px_100px] animate-grid-move" />
        </div>

        {/* 3D Background */}
        <Brands3DBackground className="absolute inset-0 pointer-events-none" />

        <main className="relative z-10 min-h-screen flex flex-col items-center justify-start px-6 py-20">
          {/* Back Button */}
          <div className="w-full max-w-7xl mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-gray-400 hover:text-white transition-all"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className={`transition-all duration-800 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-4">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Select Manufacturer</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-center bg-gradient-to-r from-white via-gray-300 to-blue-400 bg-clip-text text-transparent">
              Choose Your Brand
            </h1>
            <p className="text-gray-400 text-lg mt-4 max-w-2xl text-center">
              Explore 5 iconic models per brand with immersive 3D X-Ray views and studio photography
            </p>
          </div>

          {/* Brand Grid */}
          <div className={`transition-all duration-800 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mt-12">
              {brands.map((brand, index) => (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:border-blue-400/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]"
                  style={{
                    transitionDelay: `${index * 80}ms`,
                    '--brandColor': brand.color
                  }}
                >
                  {/* Brand color atmosphere */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[var(--brandColor)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />

                  {/* Brand icon with glow */}
                  <div className="absolute top-6 left-6 z-20">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-4xl transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--brandColor)]/50 group-hover:shadow-[0_0_30px_var(--brandColor)]">
                      {brand.icon}
                    </div>
                  </div>

                  {/* 3D Wireframe car silhouette hint */}
                  <div className="absolute bottom-0 right-0 w-full h-full flex items-end justify-end p-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <svg viewBox="0 0 100 40" className="w-48 h-20" style={{ filter: `drop-shadow(0 0 10px ${brand.color})` }}>
                      <path
                        d="M10 30 L15 15 L85 15 L90 30 Z"
                        stroke={brand.color}
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="8,4"
                        className="animate-dash"
                      />
                      <circle cx="25" cy="30" r="5" stroke={brand.color} strokeWidth="1.5" fill="none" />
                      <circle cx="75" cy="30" r="5" stroke={brand.color} strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 z-20 text-center">
                    <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">5 Models Available</p>
                    <h3 className="text-2xl font-black text-white mt-2">{brand.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{brand.category}</p>
                    <div className="flex justify-center gap-1 mt-4 flex-wrap">
                      {brand.models.slice(0, 3).map((model, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">{model}</span>
                      ))}
                      <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-500">+{brand.models.length - 3} more</span>
                    </div>
                  </div>

                  <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                      →
                    </div>
                  </div>

                  {/* Accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--brandColor)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}