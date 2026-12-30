'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const brands = [
  { name: 'Mahindra', slug: 'mahindra', models: ['Thar', 'XUV700', 'Scorpio-N', 'Bolero', 'XUV300'], color: '#DC2626', icon: '🚙' },
  { name: 'Honda', slug: 'honda', models: ['City', 'Amaze', 'Elevate', 'Jazz', 'WR-V'], color: '#EF4444', icon: '🚗' },
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki', models: ['Brezza', 'Swift', 'Baleno', 'Grand Vitara', 'Ertiga'], color: '#2563EB', icon: '🚗' },
  { name: 'Land Rover', slug: 'land-rover', models: ['Range Rover Velar', 'Range Rover Sport', 'Range Rover Evoque', 'Discovery Sport', 'Defender'], color: '#475569', icon: '🚙' },
  { name: 'Toyota', slug: 'toyota', models: ['Fortuner', 'Innova Crysta', 'Hyryder', 'Camry', 'Glanza'], color: '#D97706', icon: '🚙' },
  { name: 'BMW', slug: 'bmw', models: ['X5', 'X3', 'X7', 'X1', '3 Series'], color: '#1D4ED8', icon: '🚗' },
  { name: 'Audi', slug: 'audi', models: ['Q7', 'Q5', 'Q8', 'Q3', 'A6'], color: '#0284C7', icon: '🚗' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', models: ['GLE', 'GLC', 'GLS', 'GLA', 'E-Class'], color: '#1E293B', icon: '🚗' },
]

export default function BrandsPage() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(148,163,184,0.15)_0%,_transparent_70%)]" />

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        {/* Back Button */}
        <div className="w-full max-w-6xl mb-8">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mt-12">
            {brands.map((brand, index) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:border-blue-400/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-3xl">{brand.icon}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 z-20 text-center">
                  <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">5 Models Available</p>
                  <h3 className="text-2xl font-black text-white mt-2">{brand.name}</h3>
                  <div className="flex justify-center gap-1 mt-3">
                    {brand.models.slice(0, 3).map((model, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">{model}</span>
                    ))}
                    <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-500">+{brand.models.length - 3} more</span>
                  </div>
                </div>
                <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                    →
                  </div>
                </div>
                {/* Accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: brand.color }} />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}