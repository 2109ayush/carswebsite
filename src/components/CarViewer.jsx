'use client'

import * as THREE from 'three'
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Environment, ContactShadows, CameraShake, Float, Stars } from '@react-three/drei'

// 3D Procedural Models for all cars
const TharModel = ({ color, explode }) => (
  <group>
    <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.6, 1.1, 2.0]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
    </mesh>
    <group position={[-0.2, 1.8 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.9, 1.9]} />
        <meshStandardMaterial color="#111827" roughness={0.8} />
      </mesh>
    </group>
    <mesh position={[1.1, 1.2 + explode * 0.4, 0]}>
      <boxGeometry args={[1.3, 0.4, 1.9]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
    </mesh>
    {[-1.1, 1.1].map((x) =>
      [-1.05 - explode * 0.3, 1.05 + explode * 0.3].map((z, idx) => (
        <mesh key={`${x}-${idx}`} position={[x, 0.45, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.35, 24]} />
          <meshStandardMaterial color="#0F172A" roughness={0.9} />
        </mesh>
      ))
    )}
  </group>
)

const SedanModel = ({ color, explode }) => (
  <group>
    <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 0.6, 1.8]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
    </mesh>
    <group position={[-0.1, 1.0 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.65, 1.5]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
    {[-1.4, 1.4].map((x) =>
      [-0.95 - explode * 0.3, 0.95 + explode * 0.3].map((z, idx) => (
        <mesh key={`${x}-${idx}`} position={[x, 0.35, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.22, 24]} />
          <meshStandardMaterial color="#1E293B" roughness={0.8} />
        </mesh>
      ))
    )}
  </group>
)

const SUVModel = ({ color, explode }) => (
  <group>
    <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.8, 0.8, 1.9]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </mesh>
    <group position={[-0.1, 1.4 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.75, 1.6]} />
        <meshStandardMaterial color="#0F172A" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
    {[-1.2, 1.2].map((x) =>
      [-0.98 - explode * 0.3, 0.98 + explode * 0.3].map((z, idx) => (
        <mesh key={`${x}-${idx}`} position={[x, 0.4, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      ))
    )}
  </group>
)

const CarModel = ({ car, explode }) => {
  const group = useRef(null)

  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05
    }
  })

  const primaryColor =
    car.make === 'Mahindra' ? '#DC2626' :
    car.make === 'Honda' ? '#EF4444' :
    car.make === 'Maruti Suzuki' ? '#2563EB' :
    car.make === 'Land Rover' ? '#475569' :
    car.make === 'Toyota' ? '#D97706' :
    car.make === 'BMW' ? '#1D4ED8' :
    car.make === 'Audi' ? '#0284C7' : '#1E293B'

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
      <group ref={group}>
        {car.id === 'mahindra-thar' ? (
          <TharModel color={primaryColor} explode={explode} />
        ) : car.id === 'honda-city' ? (
          <SedanModel color={primaryColor} explode={explode} />
        ) : (
          <SUVModel color={primaryColor} explode={explode} />
        )}
      </group>
    </Float>
  )
}

export default function CarViewer({ car, onClose }) {
  const [viewMode, setViewMode] = useState('3d') // '3d' or 'photo'
  const [explode, setExplode] = useState(0)

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-950 via-black to-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
      {/* Top Header / Toggle Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-30 pointer-events-none">
        <div className="pointer-events-auto">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase block mb-1">
            {car.category} Series Showcase
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-white">
            {car.make} <span className="text-blue-400">{car.model}</span>
          </h2>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          {/* View Mode Toggle */}
          <div className="bg-black/80 backdrop-blur-xl p-1 rounded-2xl border border-white/20 flex gap-1 shadow-2xl">
            <button
              onClick={() => setViewMode('3d')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === '3d' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              🎮 3D VR X-Ray
            </button>
            <button
              onClick={() => setViewMode('photo')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'photo' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              📸 Real Studio Photo
            </button>
          </div>

          {viewMode === '3d' && (
            <div className="bg-black/80 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/20 flex items-center gap-2 shadow-2xl">
              <span className="text-xs font-semibold text-blue-400 uppercase">Explode:</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explode}
                onChange={(e) => setExplode(parseFloat(e.target.value))}
                className="w-24 accent-blue-500 cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative w-full h-full">
        {viewMode === '3d' ? (
          <Canvas shadows camera={{ position: [5, 4, 6], fov: 40 }}>
            <color attach="background" args={['#030712']} />
            <ambientLight intensity={0.8} />
            <spotLight position={[10, 15, 10]} angle={0.25} penumbra={1} intensity={2.5} castShadow />
            <pointLight position={[-10, 5, -10]} intensity={1} color="#60A5FA" />
            <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1} />
            <Environment preset="city" />
            <CarModel car={car} explode={explode} />
            <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={12} blur={2.5} far={4} />
            <OrbitControls enablePan={true} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} />
            <CameraShake intensity={0.01} />
          </Canvas>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center bg-black p-8">
            <img
              src={car.image}
              alt={`${car.make} ${car.model}`}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />
            <div className="absolute bottom-12 left-12 bg-black/70 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white">
              <p className="text-sm font-semibold">📸 Official Studio Photography • {car.color}</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Specs HUD */}
      <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 z-30 shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Price Range</p>
            <p className="text-xl font-extrabold text-white">{car.price}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Engine Specs</p>
            <p className="text-base font-bold text-blue-400">{car.engine}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Mileage</p>
            <p className="text-base font-bold text-white">{car.mileage}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Power Output</p>
            <p className="text-base font-bold text-emerald-400">{car.stats.power}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
