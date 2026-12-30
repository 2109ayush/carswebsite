'use client'

import * as THREE from 'three'
import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Environment, ContactShadows, CameraShake, Float, Stars } from '@react-three/drei'

const SUVBody = ({ color, explode }) => (
  <group>
    {/* Main Body */}
    <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
      <boxGeometry args={[4, 1, 2]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </mesh>
    {/* Cabin (Brezza-like) */}
    <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.2, 0.8, 1.6]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.2, 0.1, 1.6]} />
      <meshStandardMaterial color="#222" metalness={0.5} roughness={0.5} />
    </mesh>
  </group>
)

const CarModel = ({ car, explode }) => {
  const group = useRef(null)

  const carColor = car.make === 'Maruti Suzuki' ? '#3b82f6' : '#555'

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={group}>
        <SUVBody color={carColor} explode={explode} />
        {/* Wheels */}
        {[-1.2, 1.2].map((x) =>
          [-0.8, 0.8].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.4, z]}>
              <cylinderGeometry args={[0.4, 0.4, 0.3, 24]} />
              <meshStandardMaterial color="#111" />
            </mesh>
          ))
        )}
      </group>
    </Float>
  )
}

export default function CarViewer({ car, onClose }) {
  const [explode, setExplode] = useState(0)

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-700 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 40 }}>
        <color attach="background" args={['#0a0a0a']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <Environment preset="night" />

        <CarModel car={car} explode={explode} />

        <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={10} blur={2} />
        <OrbitControls enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2} />
        <CameraShake intensity={0.01} />
      </Canvas>

      {/* Modern Overlay */}
      <div className="absolute top-6 left-6 text-white z-20">
        <h2 className="text-4xl font-black uppercase tracking-tighter">{car.make}</h2>
        <h3 className="text-2xl text-accent font-light">{car.model}</h3>
      </div>

      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-40 p-3 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/20 text-white transition-all"
      >
        Close
      </button>

      <div className="absolute bottom-6 left-6 right-6 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex items-center justify-between z-30">
        <div className="grid grid-cols-3 gap-8">
          <div><p className="text-gray-400 text-xs uppercase">Engine</p><p className="text-white font-bold">{car.engine}</p></div>
          <div><p className="text-gray-400 text-xs uppercase">Power</p><p className="text-white font-bold">{car.stats.power}</p></div>
          <div><p className="text-gray-400 text-xs uppercase">Price</p><p className="text-white font-bold">{car.price}</p></div>
        </div>
      </div>
    </div>
  )
}
