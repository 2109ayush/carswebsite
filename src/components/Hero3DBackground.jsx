'use client'

import * as THREE from 'three'
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Environment } from '@react-three/drei'

// Create floating geometric shapes representing car parts
const FloatingElements = () => {
  const groupRef = useRef(null)
  const elements = useMemo(() => {
    const group = new THREE.Group()
    const shapes = []

    // Create various floating car parts
    for (let i = 0; i < 15; i++) {
      let geometry
      const type = i % 5

      if (type === 0) {
        // Engine block
        geometry = new THREE.BoxGeometry(0.8, 0.6, 0.7)
      } else if (type === 1) {
        // Wheel
        geometry = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16)
      } else if (type === 2) {
        // Piston
        geometry = new THREE.CylinderGeometry(0.15, 0.15, 0.4, 8)
      } else if (type === 3) {
        // Gear
        geometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8)
      } else {
        // Brake rotor
        geometry = new THREE.CylinderGeometry(0.25, 0.25, 0.05, 24)
      }

      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.58 + Math.random() * 0.1, 0.7, 0.4 + Math.random() * 0.2),
        metalness: 0.6 + Math.random() * 0.3,
        roughness: 0.2 + Math.random() * 0.3,
        transparent: true,
        opacity: 0.3 + Math.random() * 0.3,
      })

      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20 + 5,
        (Math.random() - 0.5) * 30 - 10
      )
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )
      mesh.userData = {
        initialPosition: mesh.position.clone(),
        initialRotation: mesh.rotation.clone(),
        speed: 0.2 + Math.random() * 0.3,
        amplitude: 1 + Math.random() * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.5,
      }
      shapes.push(mesh)
      group.add(mesh)
    }

    return { group, shapes }
  }, [])

  useFrame((state) => {
    if (elements.shapes) {
      elements.shapes.forEach((mesh, i) => {
        const time = state.clock.elapsedTime * mesh.userData.speed
        mesh.position.y = mesh.userData.initialPosition.y + Math.sin(time) * mesh.userData.amplitude
        mesh.position.x = mesh.userData.initialPosition.x + Math.cos(time * 0.7) * mesh.userData.amplitude * 0.5
        mesh.position.z = mesh.userData.initialPosition.z + Math.sin(time * 0.5) * mesh.userData.amplitude * 0.5

        mesh.rotation.x = mesh.userData.initialRotation.x + time * mesh.userData.rotationSpeed
        mesh.rotation.y = mesh.userData.initialRotation.y + time * mesh.userData.rotationSpeed * 1.3
        mesh.rotation.z = mesh.userData.initialRotation.z + time * mesh.userData.rotationSpeed * 0.7
      })
    }
  })

  return <group ref={groupRef}>{elements.group}</group>
}

// Create wireframe car silhouettes
const WireframeCars = () => {
  const groupRef = useRef(null)
  const cars = useMemo(() => {
    const group = new THREE.Group()
    const carGroup = []

    const brandColors = [
      0xDC2626, // Mahindra Red
      0xEF4444, // Honda Red
      0x2563EB, // Maruti Blue
      0x475569, // Land Rover Slate
      0xD97706, // Toyota Gold
      0x1D4ED8, // BMW Blue
      0x0284C7, // Audi Blue
      0x1E293B, // Mercedes Dark
    ]

    for (let i = 0; i < 8; i++) {
      const carGroup = new THREE.Group()
      const color = brandColors[i]

      // Body wireframe
      const bodyGeo = new THREE.BoxGeometry(3, 1, 1.6)
      const bodyEdges = new THREE.EdgesGeometry(bodyGeo)
      const bodyWire = new THREE.LineSegments(
        bodyEdges,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.15 })
      )
      bodyWire.position.set(0, 0.8, 0)
      carGroup.add(bodyWire)

      // Cabin wireframe
      const cabinGeo = new THREE.BoxGeometry(1.8, 0.8, 1.4)
      const cabinEdges = new THREE.EdgesGeometry(cabinGeo)
      const cabinWire = new THREE.LineSegments(
        cabinEdges,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.15 })
      )
      cabinWire.position.set(-0.3, 1.5, 0)
      carGroup.add(cabinWire)

      // Wheels wireframe
      const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.2, 16)
      const wheelEdges = new THREE.EdgesGeometry(wheelGeo)
      ;[-1, 1].forEach((side, idx) => {
        ;[1.2, -1.2].forEach((x) => {
          const wheelWire = new THREE.LineSegments(
            wheelEdges,
            new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.1 })
          )
          wheelWire.position.set(x, 0.45, side * 0.9)
          wheelWire.rotation.z = Math.PI / 2
          carGroup.add(wheelWire)
        })
      })

      carGroup.position.set(
        (i - 3.5) * 8,
        -2 + Math.sin(i) * 1.5,
        -15 + Math.cos(i) * 5
      )
      carGroup.userData = {
        initialPosition: carGroup.position.clone(),
        speed: 0.15 + i * 0.02,
        swayAmplitude: 2 + i * 0.3,
      }
      cars.push(carGroup)
      group.add(carGroup)
    }

    return { group, cars }
  }, [])

  useFrame((state) => {
    if (cars.cars) {
      cars.cars.forEach((car, i) => {
        const time = state.clock.elapsedTime * car.userData.speed
        car.position.x = car.userData.initialPosition.x + Math.sin(time) * car.userData.swayAmplitude
        car.position.z = car.userData.initialPosition.z + Math.cos(time * 0.8) * car.userData.swayAmplitude * 0.5
        car.rotation.y = Math.sin(time * 0.5) * 0.1
      })
    }
  })

  return <group ref={groupRef}>{cars.group}</group>
}

// Particle field
const ParticleField = () => {
  const pointsRef = useRef(null)
  const particles = useMemo(() => {
    const count = 3000
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const brandColors = [
      new THREE.Color(0xDC2626),
      new THREE.Color(0xEF4444),
      new THREE.Color(0x2563EB),
      new THREE.Color(0x475569),
      new THREE.Color(0xD97706),
      new THREE.Color(0x1D4ED8),
      new THREE.Color(0x0284C7),
      new THREE.Color(0x1E293B),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      // Spherical distribution around center
      const radius = 20 + Math.random() * 30
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) - 5
      positions[i3 + 2] = radius * Math.cos(phi) - 10

      const color = brandColors[Math.floor(Math.random() * brandColors.length)]
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      sizes[i] = Math.random() * 2 + 0.5
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    })

    const points = new THREE.Points(geometry, material)
    points.userData = { initialPositions: positions.slice() }

    return points
  }, [])

  useFrame((state) => {
    if (particles) {
      const positions = particles.geometry.attributes.position.array
      const initialPositions = particles.userData.initialPositions
      const time = state.clock.elapsedTime

      for (let i = 0; i < positions.length; i += 3) {
        // Slow rotation around Y axis
        const x = initialPositions[i]
        const z = initialPositions[i + 2]
        const angle = time * 0.02
        positions[i] = x * Math.cos(angle) - z * Math.sin(angle)
        positions[i + 2] = x * Math.sin(angle) + z * Math.cos(angle)

        // Subtle vertical floating
        positions[i + 1] = initialPositions[i + 1] + Math.sin(time * 0.5 + i * 0.01) * 0.3
      }

      particles.geometry.attributes.position.needsUpdate = true
      particles.rotation.y = time * 0.005
    }
  })

  return <points ref={pointsRef} {...particles} />
}

export default function Hero3DBackground() {
  return (
    <Canvas
      camera={{ position: [0, 5, 15], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
      shadows
    >
      <color attach="background" args={['#000000', 0]} />
      <fog attach="fog" args={['#030712', 10, 50]} />

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 20, 10]} intensity={0.5} color="#60A5FA" />
      <directionalLight position={[-10, 10, -10]} intensity={0.3} color="#FBBF24" />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#3B82F6" distance={50} decay={2} />

      {/* Star field */}
      <Stars radius={100} depth={100} count={5000} factor={4} saturation={0} fade speed={0.5} />

      {/* Environment */}
      <Environment preset="city" background={false} />

      {/* Scene elements */}
      <ParticleField />
      <FloatingElements />
      <WireframeCars />
    </Canvas>
  )
}