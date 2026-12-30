'use client'

import * as THREE from 'three'
import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, Stage, Environment, ContactShadows, CameraShake } from '@react-three/drei'

const CarModel = ({ car }) => {
  const group = useRef(null)

  // Since we don't have actual GLTF models, we'll create procedural geometry
  return (
    <group ref={group}>
      {/* Car Body */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.BoxGeometry(4, 1.2, 2)}
        material={new THREE.MeshStandardMaterial({
          color: car.make === 'Mahindra' ? '#C00000' :
                 car.make === 'Honda' ? '#E30613' :
                 car.make === 'Maruti Suzuki' ? '#8B7355' :
                 car.make === 'Land Rover' ? '#6B7A8D' :
                 car.make === 'Toyota' ? '#5D4E37' :
                 car.make === 'BMW' ? '#1E3A8A' :
                 car.make === 'Audi' ? '#0F3460' : '#0D1B2A',
          metalness: 0.8,
          roughness: 0.2,
        })}
        position={[0, 0.6, 0]}
      />
      {/* Car Roof */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.BoxGeometry(2.5, 0.8, 1.6)}
        material={new THREE.MeshStandardMaterial({
          color: car.make === 'Mahindra' ? '#C00000' :
                 car.make === 'Honda' ? '#E30613' :
                 car.make === 'Maruti Suzuki' ? '#8B7355' :
                 car.make === 'Land Rover' ? '#6B7A8D' :
                 car.make === 'Toyota' ? '#5D4E37' :
                 car.make === 'BMW' ? '#1E3A8A' :
                 car.make === 'Audi' ? '#0F3460' : '#0D1B2A',
          metalness: 0.8,
          roughness: 0.2,
        })}
        position={[0, 1.6, -0.2]}
      />
      {/* Front Window */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.BoxGeometry(2.4, 0.7, 0.1)}
        material={new THREE.MeshPhysicalMaterial({
          color: '#1A2A3A',
          metalness: 0.0,
          roughness: 0.1,
          transmission: 0.9,
          thickness: 0.5,
          ior: 1.5,
          transparent: true,
          opacity: 0.3,
        })}
        position={[0, 1.6, 0.75]}
      />
      {/* Rear Window */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.BoxGeometry(2.4, 0.7, 0.1)}
        material={new THREE.MeshPhysicalMaterial({
          color: '#1A2A3A',
          metalness: 0.0,
          roughness: 0.1,
          transmission: 0.9,
          thickness: 0.5,
          ior: 1.5,
          transparent: true,
          opacity: 0.3,
        })}
        position={[0, 1.6, -1.15]}
      />
      {/* Wheels */}
      {[-1.8, 1.8].map((x) =>
        [-1.1, 1.1].map((z) => (
          <Wheel key={`${x}-${z}`} position={[x, 0.35, z]} />
        ))
      )}
      {/* Headlights */}
      <mesh
        geometry={new THREE.SphereGeometry(0.25, 16, 16)}
        material={new THREE.MeshBasicMaterial({ color: '#FFFFE0', emissive: '#FFFFE0', emissiveIntensity: 1 })}
        position={[-1.9, 0.6, 1.1]}
      />
      <mesh
        geometry={new THREE.SphereGeometry(0.25, 16, 16)}
        material={new THREE.MeshBasicMaterial({ color: '#FFFFE0', emissive: '#FFFFE0', emissiveIntensity: 1 })}
        position={[1.9, 0.6, 1.1]}
      />
      {/* Taillights */}
      <mesh
        geometry={new THREE.BoxGeometry(0.4, 0.3, 0.1)}
        material={new THREE.MeshBasicMaterial({ color: '#FF0000', emissive: '#FF0000', emissiveIntensity: 1 })}
        position={[-1.9, 0.6, -1.1]}
      />
      <mesh
        geometry={new THREE.BoxGeometry(0.4, 0.3, 0.1)}
        material={new THREE.MeshBasicMaterial({ color: '#FF0000', emissive: '#FF0000', emissiveIntensity: 1 })}
        position={[1.9, 0.6, -1.1]}
      />
    </group>
  )
}

const Wheel = ({ position }) => {
  return (
    <group position={position}>
      {/* Tire */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.CylinderGeometry(0.4, 0.4, 0.25, 16)}
        material={new THREE.MeshStandardMaterial({ color: '#1A1A1A', roughness: 0.9, metalness: 0.1 })}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {/* Rim */}
      <mesh
        castShadow
        receiveShadow
        geometry={new THREE.CylinderGeometry(0.28, 0.28, 0.26, 16)}
        material={new THREE.MeshStandardMaterial({ color: '#C0C0C0', roughness: 0.3, metalness: 0.9 })}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  )
}

const FloatingParticles = () => {
  const pointsRef = useRef(null)
  const positions = new Float32Array(500 * 3)
  for (let i = 0; i < 500 * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20
  }

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0001
      pointsRef.current.rotation.x += 0.00005
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={500} itemSize={3} array={positions} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#3B82F6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

const CarScene = ({ car }) => {
  const { camera } = useThree()

  return (
    <>
      <Environment preset="city" background={false} />
      <Stage
        contactShadowOpacity={0.4}
        shadows
        intensity={1}
        environment="city"
        preset="studio"
        grid={false}
      >
        <CarModel car={car} />
      </Stage>
      <FloatingParticles />
      <ContactShadows opacity={0.3} scale={10} />
    </>
  )
}

export default function CarViewer({ car, onClose }) {
  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="w-full h-full rounded-xl"
      >
        <CarScene car={car} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={15}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
        <CameraShake intensity={0.05} />
      </Canvas>

      {/* Info Panel */}
      <Html className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="bg-secondary/80 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">
                  {car.make} {car.model}
                </h2>
                <p className="text-gray-400">{car.color}</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Price</h3>
                <p className="text-xl font-semibold text-white">{car.price}</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Mileage</h3>
                <p className="text-xl font-semibold text-white">{car.mileage}</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Engine</h3>
                <p className="text-xl font-semibold text-white">{car.engine}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-xs text-gray-500 block mb-1">Power</span>
                <span className="text-lg font-medium text-white">{car.stats.power}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Torque</span>
                <span className="text-lg font-medium text-white">{car.stats.torque}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Transmission</span>
                <span className="text-lg font-medium text-white">{car.stats.transmission}</span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block mb-1">Fuel Type</span>
                <span className="text-lg font-medium text-white">{car.stats.fuelType}</span>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <button className="px-6 py-3 bg-accent hover:bg-blue-600 text-white font-medium rounded-lg transition-colors">
                Book Test Drive
              </button>
              <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-colors border border-white/20">
                Compare
              </button>
              <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-colors border border-white/20">
                Share
              </button>
            </div>
          </div>
        </div>
      </Html>

      {/* Close Button */}
      <Html className="absolute top-4 right-4 pointer-events-none">
        <button
          onClick={onClose}
          className="pointer-events-auto p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/20"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </Html>

      {/* Controls Hint */}
      <Html className="absolute bottom-4 left-4 pointer-events-none">
        <div className="bg-white/10 backdrop-blur-lg rounded-lg p-3 border border-white/20 text-sm text-gray-300">
          <p>🖱️ Drag to rotate</p>
          <p>🔍 Scroll to zoom</p>
          <p>🤚 Right-click + drag to pan</p>
        </div>
      </Html>
    </div>
  )
}