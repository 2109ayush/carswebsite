'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'

function FloatingParts({ brandColors }) {
  const parts = useMemo(() => {
    const items = []
    for (let i = 0; i < 12; i++) {
      const type = Math.floor(Math.random() * 4)
      const color = new THREE.Color(brandColors[Math.floor(Math.random() * brandColors.length)])
      items.push({ type, color, id: i })
    }
    return items
  }, [brandColors])

  return (
    <group>
      {parts.map((part) => (
        <FloatingPart key={part.id} type={part.type} color={part.color} />
      ))}
    </group>
  )
}

function FloatingPart({ type, color }) {
  const meshRef = useRef()
  const speed = useMemo(() => 0.1 + Math.random() * 0.3, [])
  const rotationSpeed = useMemo(() => ({
    x: (Math.random() - 0.5) * 0.5,
    y: (Math.random() - 0.5) * 0.5,
    z: (Math.random() - 0.5) * 0.5
  }), [])
  const position = useMemo(() => ({
    x: (Math.random() - 0.5) * 60,
    y: (Math.random() - 0.5) * 40,
    z: (Math.random() - 0.5) * 60
  }), [])

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed.x * delta
      meshRef.current.rotation.y += rotationSpeed.y * delta
      meshRef.current.rotation.z += rotationSpeed.z * delta
      meshRef.current.position.y += Math.sin(state.clock.getElapsedTime() * speed + position.x) * 0.01
    }
  })

  let geometry
  switch (type) {
    case 0:
      geometry = <boxGeometry args={[1.5, 0.5, 3]} />
      break
    case 1:
      geometry = <cylinderGeometry args={[0.8, 0.8, 1.5, 16]} />
      break
    case 2:
      geometry = <torusGeometry args={[0.6, 0.2, 8, 16]} />
      break
    default:
      geometry = <octahedronGeometry args={[0.8, 0]} />
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      receiveShadow
    >
      {geometry}
      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.3}
        transparent
        opacity={0.6}
        emissive={color}
        emissiveIntensity={0.1}
        wireframe={Math.random() > 0.7}
      />
    </mesh>
  )
}

function WireframeSilhouette({ brandColor }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.3
      groupRef.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.07) * 0.15
    }
  })

  return (
    <group ref={groupRef} position={[0, -2, -10]} scale={8}>
      {/* Car body wireframe */}
      <mesh>
        <boxGeometry args={[2, 0.8, 4]} />
        <meshBasicMaterial
          color={brandColor}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 0.9, -0.5]}>
        <boxGeometry args={[1.5, 0.6, 2]} />
        <meshBasicMaterial
          color={brandColor}
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
      {/* Wheels */}
      {[-1, 1].map((side) => (
        <group key={`wheel-${side}`} position={[side * 1.1, -0.6, 1.5]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.5, 0.08, 8, 16]} />
            <meshBasicMaterial color={brandColor} wireframe transparent opacity={0.4} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((side) => (
        <group key={`wheel-rear-${side}`} position={[side * 1.1, -0.6, -1.5]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.5, 0.08, 8, 16]} />
            <meshBasicMaterial color={brandColor} wireframe transparent opacity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ParticleField({ brandColors }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const count = 800
    const arr = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const radius = 20 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = radius * Math.cos(phi)

      const color = new THREE.Color(brandColors[Math.floor(Math.random() * brandColors.length)])
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = 0.5 + Math.random() * 1.5
    }
    return { positions: arr, colors, sizes }
  }, [brandColors])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0001
      pointsRef.current.rotation.x += 0.00005
      const time = state.clock.getElapsedTime()
      const positions = pointsRef.current.geometry.attributes.position.array
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time + positions[i] * 0.1) * 0.001
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.positions.length / 3} itemSize={3} array={positions.positions} />
        <bufferAttribute attach="attributes-color" count={positions.colors.length / 3} itemSize={3} array={positions.colors} />
        <bufferAttribute attach="attributes-size" count={positions.sizes.length} itemSize={1} array={positions.sizes} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </points>
  )
}

function Brands3DBackgroundContent({ brandColors }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 20, 10]} intensity={0.5} color="#ffffff" />
      <directionalLight position={[-10, 10, -10]} intensity={0.3} color="#ffffff" />

      <ParticleField brandColors={brandColors} />
      <FloatingParts brandColors={brandColors} />

      {brandColors.map((color, i) => (
        <WireframeSilhouette key={i} brandColor={color} position={[(i - 1) * 25, -5, -15]} />
      ))}
    </>
  )
}

import { useRef } from 'react'

export default function Brands3DBackground() {
  const brandColors = [
    '#DC2626', '#EF4444', '#2563EB', '#475569',
    '#D97706', '#1D4ED8', '#0284C7', '#1E293B'
  ]

  return (
    <Canvas
      camera={{ position: [0, 0, 30], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      style={{ width: '100%', height: '100%' }}
    >
      <fog attach="fog" args={['#000000', 10, 80]} />
      <Brands3DBackgroundContent brandColors={brandColors} />
    </Canvas>
  )
}