'use client'

import * as THREE from 'three'
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Environment, ContactShadows, CameraShake, Float, Stars } from '@react-three/drei'

// 1. MAHINDRA THAR (Rugged 4x4 Off-Roader)
const TharModel = ({ color, explode }) => (
  <group>
    {/* Body */}
    <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.6, 1.1, 2.0]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
    </mesh>
    {/* Boxy Soft-top / Hard-top Cabin */}
    <group position={[-0.2, 1.8 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.9, 1.9]} />
        <meshStandardMaterial color="#111827" roughness={0.8} />
      </mesh>
      {/* Front Windshield */}
      <mesh position={[1.01, 0, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.05, 0.7, 1.7]} />
        <meshPhysicalMaterial color="#93C5FD" transmission={0.9} opacity={0.3} transparent />
      </mesh>
    </group>
    {/* Engine & Bonnet */}
    <mesh position={[1.1, 1.2 + explode * 0.4, 0]}>
      <boxGeometry args={[1.3, 0.4, 1.9]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.4} />
    </mesh>
    {/* Spare Wheel on Back */}
    <mesh position={[-1.9 - explode * 0.4, 1.1, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.45, 0.45, 0.3, 24]} />
      <meshStandardMaterial color="#1E293B" />
    </mesh>
    {/* Round Headlights */}
    <mesh position={[1.81, 1.1, 0.6]}>
      <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} rotation={[0, 0, Math.PI / 2]} />
      <meshBasicMaterial color="#FEF08A" />
    </mesh>
    <mesh position={[1.81, 1.1, -0.6]}>
      <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} rotation={[0, 0, Math.PI / 2]} />
      <meshBasicMaterial color="#FEF08A" />
    </mesh>
    {/* 4x4 Big Offroad Wheels */}
    {[-1.1, 1.1].map((x) =>
      [-1.05 - explode * 0.3, 1.05 + explode * 0.3].map((z, idx) => (
        <group key={`${x}-${idx}`} position={[x, 0.45, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.35, 24]} />
            <meshStandardMaterial color="#0F172A" roughness={0.9} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.37, 16]} />
            <meshStandardMaterial color="#64748B" metalness={0.8} />
          </mesh>
        </group>
      ))
    )}
  </group>
)

// 2. HONDA CITY (Sleek Executive Sedan)
const SedanModel = ({ color, explode }) => (
  <group>
    {/* Low Aerodynamic Body */}
    <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 0.6, 1.8]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
    </mesh>
    {/* Sloped Roof Cabin */}
    <group position={[-0.1, 1.0 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.65, 1.5]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Sleek Windshield */}
      <mesh position={[1.1, -0.05, 0]} rotation={[0, 0, -0.6]}>
        <boxGeometry args={[0.08, 0.7, 1.4]} />
        <meshPhysicalMaterial color="#38BDF8" transmission={0.9} opacity={0.3} transparent />
      </mesh>
    </group>
    {/* Sleek LED Headlight Bar */}
    <mesh position={[2.21, 0.6, 0]}>
      <boxGeometry args={[0.05, 0.15, 1.6]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    {/* Sedan Wheels */}
    {[-1.4, 1.4].map((x) =>
      [-0.95 - explode * 0.3, 0.95 + explode * 0.3].map((z, idx) => (
        <group key={`${x}-${idx}`} position={[x, 0.35, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.22, 24]} />
            <meshStandardMaterial color="#1E293B" roughness={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.24, 16]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.95} />
          </mesh>
        </group>
      ))
    )}
  </group>
)

// 3. MARUTI BREZZA (Compact SUV)
const BrezzaModel = ({ color, explode }) => (
  <group>
    <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.8, 0.8, 1.9]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </mesh>
    {/* Dual Tone Floating Black Roof */}
    <group position={[-0.1, 1.4 + explode * 0.8, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.75, 1.6]} />
        <meshStandardMaterial color="#0F172A" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Roof Rails */}
      {[-0.7, 0.7].map((z, i) => (
        <mesh key={i} position={[0, 0.42, z]}>
          <boxGeometry args={[2.0, 0.06, 0.06]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.9} />
        </mesh>
      ))}
    </group>
    {/* Wheels */}
    {[-1.2, 1.2].map((x) =>
      [-0.98 - explode * 0.3, 0.98 + explode * 0.3].map((z, idx) => (
        <group key={`${x}-${idx}`} position={[x, 0.4, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
        </group>
      ))
    )}
  </group>
)

// 4. RANGE ROVER VELAR / TOYOTA / BMW / AUDI / MERCEDES (Luxury / Premium SUVs)
const LuxurySUVModel = ({ color, explode, make }) => (
  <group>
    {/* Bold Muscular Body */}
    <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.6, 1.0, 2.1]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
    </mesh>
    {/* Panoramic Glass Roof Cabin */}
    <group position={[-0.1, 1.6 + explode * 0.9, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.8, 1.8]} />
        <meshStandardMaterial color="#020617" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
    {/* Front Grille (BMW Kidney or Audi Singleframe or Merc Star) */}
    <mesh position={[2.31, 0.8, 0]}>
      <boxGeometry args={[0.05, 0.5, 1.2]} />
      <meshStandardMaterial color="#E2E8F0" metalness={0.95} roughness={0.1} />
    </mesh>
    {/* Premium Large Alloy Wheels */}
    {[-1.5, 1.5].map((x) =>
      [-1.08 - explode * 0.3, 1.08 + explode * 0.3].map((z, idx) => (
        <group key={`${x}-${idx}`} position={[x, 0.45, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.28, 24]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.3, 20]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>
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
        ) : car.id === 'suzuki-brezza' ? (
          <BrezzaModel color={primaryColor} explode={explode} />
        ) : (
          <LuxurySUVModel color={primaryColor} explode={explode} make={car.make} />
        )}
      </group>
    </Float>
  )
}

export default function CarViewer({ car, onClose }) {
  const [explode, setExplode] = useState(0)

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-950 via-black to-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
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

      {/* Car Title Overlay */}
      <div className="absolute top-6 left-6 text-white z-20 pointer-events-none">
        <span className="text-xs font-mono tracking-widest text-blue-400 uppercase block mb-1">
          {car.category} Series 3D Model
        </span>
        <h2 className="text-4xl font-black uppercase tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
          {car.make}
        </h2>
        <h3 className="text-2xl text-blue-400 font-semibold">{car.model}</h3>
      </div>

      {/* Exploded View VR Slider */}
      <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-xl px-5 py-2.5 rounded-2xl border border-white/15 flex items-center gap-3 z-30 shadow-xl">
        <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
          🔍 X-Ray Explode:
        </span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={explode}
          onChange={(e) => setExplode(parseFloat(e.target.value))}
          className="w-32 accent-blue-500 cursor-pointer"
        />
        <span className="text-xs font-mono text-gray-300 w-8">
          {Math.round(explode * 100)}%
        </span>
      </div>

      {/* Bottom Specs HUD */}
      <div className="absolute bottom-6 left-6 right-6 bg-black/70 backdrop-blur-xl rounded-2xl border border-white/15 p-6 z-30 shadow-2xl">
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
