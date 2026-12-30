'use client'

import * as THREE from 'three'
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Environment, ContactShadows, CameraShake } from '@react-three/drei'

const CarModel = ({ car, explode }) => {
  const group = useRef(null)

  // Smooth interpolation for explode effect
  useFrame((state, delta) => {
    if (group.current) {
      // Gentle floating animation
      group.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05
    }
  })

  const primaryColor =
    car.make === 'Mahindra' ? '#C00000' :
    car.make === 'Honda' ? '#E30613' :
    car.make === 'Maruti Suzuki' ? '#8B7355' :
    car.make === 'Land Rover' ? '#6B7A8D' :
    car.make === 'Toyota' ? '#5D4E37' :
    car.make === 'BMW' ? '#1E3A8A' :
    car.make === 'Audi' ? '#0F3460' : '#0D1B2A'

  return (
    <group ref={group}>
      {/* Chassis / Floor */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[3.8, 0.2, 1.8]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Engine Block (Visible when exploded) */}
      <group position={[-1.2 + explode * 0.8, 0.7, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 0.8, 1.2]} />
          <meshStandardMaterial color="#A3E635" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Engine details / cylinders */}
        {[-0.3, 0.3].map((z, i) => (
          <mesh key={i} position={[0, 0.5, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.6, 16]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.1} />
          </mesh>
        ))}
        <Html position={[0, 1.2, 0]} center distanceFactor={8}>
          <div className={`px-2 py-1 bg-black/80 text-lime-400 text-xs rounded border border-lime-500/55 whitespace-nowrap transition-opacity duration-300 ${explode > 0.1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
            ⚙️ {car.engine}
          </div>
        </Html>
      </group>

      {/* Interior Cabin & Seats (Visible when exploded) */}
      <group position={[0, 0.6 + explode * 0.4, 0]}>
        {/* Seats */}
        {[-0.3, 0.3].map((z, i) => (
          <group key={i} position={[-0.2, 0.2, z]}>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[0.6, 0.5, 0.5]} />
              <meshStandardMaterial color="#334155" roughness={0.8} />
            </mesh>
            <mesh position={[-0.2, 0.6, 0]} rotation={[0, 0, -0.2]}>
              <boxGeometry args={[0.15, 0.7, 0.45]} />
              <meshStandardMaterial color="#334155" roughness={0.8} />
            </mesh>
          </group>
        ))}
        {/* Steering Wheel */}
        <mesh position={[0.6, 0.6, 0.4]} rotation={[0.5, 0, 0]}>
          <torusGeometry args={[0.15, 0.03, 16, 32]} />
          <meshStandardMaterial color="#0F172A" metalness={0.8} />
        </mesh>
        <Html position={[0, 1.1, 0]} center distanceFactor={8}>
          <div className={`px-2 py-1 bg-black/80 text-blue-400 text-xs rounded border border-blue-500/55 whitespace-nowrap transition-opacity duration-300 ${explode > 0.1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
            🛋️ Luxury VR Cabin & Dashboard
          </div>
        </Html>
      </group>

      {/* Main Car Body (Lower) */}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[4, 0.8, 1.9]} />
        <meshStandardMaterial color={primaryColor} metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Hood (Lifts up with explode) */}
      <group position={[-1.2, 0.9, 0]} rotation={[0, 0, -explode * 0.5]}>
        <mesh position={[0.6, 0, 0]}>
          <boxGeometry args={[1.4, 0.2, 1.8]} />
          <meshStandardMaterial color={primaryColor} metalness={0.85} roughness={0.15} />
        </mesh>
      </group>

      {/* Roof (Lifts up with explode) */}
      <group position={[0, 1.2 + explode * 1.2, -0.1 - explode * 0.5]}>
        <mesh>
          <boxGeometry args={[2.2, 0.7, 1.6]} />
          <meshStandardMaterial color={primaryColor} metalness={0.85} roughness={0.15} />
        </mesh>
        {/* Windshield */}
        <mesh position={[1.1, -0.2, 0]} rotation={[0, 0, -0.5]}>
          <boxGeometry args={[0.1, 0.6, 1.5]} />
          <meshPhysicalMaterial color="#93C5FD" transmission={0.9} opacity={0.4} transparent roughness={0.1} />
        </mesh>
      </group>

      {/* Wheels */}
      {[-1.4, 1.4].map((x) =>
        [-1.05 - explode * 0.3, 1.05 + explode * 0.3].map((z, idx) => (
          <Wheel key={`${x}-${idx}`} position={[x, 0.35, z]} />
        ))
      )}

      {/* Headlights */}
      <mesh position={[-1.95, 0.7, 0.7]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#FEF08A" />
      </mesh>
      <mesh position={[-1.95, 0.7, -0.7]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#FEF08A" />
      </mesh>

      {/* Taillights */}
      <mesh position={[1.95, 0.7, 0.7]}>
        <boxGeometry args={[0.1, 0.2, 0.4]} />
        <meshBasicMaterial color="#EF4444" />
      </mesh>
      <mesh position={[1.95, 0.7, -0.7]}>
        <boxGeometry args={[0.1, 0.2, 0.4]} />
        <meshBasicMaterial color="#EF4444" />
      </mesh>
    </group>
  )
}

const Wheel = ({ position }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.38, 0.38, 0.25, 24]} />
      <meshStandardMaterial color="#111" roughness={0.9} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.24, 0.24, 0.27, 24]} />
      <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
    </mesh>
  </group>
)

export default function CarViewer({ car, onClose }) {
  const [explode, setExplode] = useState(0)

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-gray-900 via-black to-gray-950 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <Canvas
        camera={{ position: [5, 3, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 20, 10]} intensity={2.5} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        <Environment preset="city" />

        <CarModel car={car} explode={explode} />

        <ContactShadows position={[0, -0.01, 0]} opacity={0.6} scale={15} blur={2.5} far={4} />
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} minDistance={3} maxDistance={12} />
        <CameraShake intensity={0.02} />
      </Canvas>

      {/* Exploded View VR Control Bar */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 flex items-center gap-4 shadow-xl z-30">
        <span className="text-sm font-semibold text-accent flex items-center gap-2">
          🔭 VR X-Ray Exploded View:
        </span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={explode}
          onChange={(e) => setExplode(parseFloat(e.target.value))}
          className="w-48 accent-accent cursor-pointer"
        />
        <span className="text-xs text-gray-300 font-mono w-10">
          {Math.round(explode * 100)}%
        </span>
      </div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-40 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/20 text-white"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Car Info Panel */}
      <div className="absolute bottom-6 left-6 right-6 pointer-events-none z-30">
        <div className="max-w-4xl mx-auto pointer-events-auto bg-black/80 backdrop-blur-xl rounded-2xl border border-white/15 p-6 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">
                {car.make} {car.model}
              </h2>
              <p className="text-gray-400 text-sm mt-1">{car.color} • {car.category}</p>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Price</span>
              <span className="text-xl font-bold text-white">{car.price}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Engine</span>
              <span className="text-lg font-semibold text-white">{car.engine}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Mileage</span>
              <span className="text-lg font-semibold text-white">{car.mileage}</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-xs text-gray-500 block">Power</span>
              <span className="text-base font-semibold text-white">{car.stats.power}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 block">Torque</span>
              <span className="text-base font-semibold text-white">{car.stats.torque}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 block">Transmission</span>
              <span className="text-base font-semibold text-white">{car.stats.transmission}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 block">Fuel Type</span>
              <span className="text-base font-semibold text-white">{car.stats.fuelType}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
