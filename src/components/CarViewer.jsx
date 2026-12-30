'use client'

import * as THREE from 'three'
import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Environment, ContactShadows, CameraShake, Float, Stars } from '@react-three/drei'

// Enhanced procedural 3D models with internal components
const createCarModel = (car, explode) => {
  const group = new THREE.Group()

  // Determine car type and brand colors
  const isSUV = car.model && ['Thar', 'XUV700', 'Scorpio-N', 'Bolero', 'XUV300', 'Elevate', 'WR-V', 'Brezza', 'Grand Vitara', 'Ertiga', 'Fortuner', 'Hyryder', 'Innova', 'Velar', 'Sport', 'Evoque', 'Discovery', 'Defender', 'X5', 'X3', 'X7', 'X1', 'Q7', 'Q5', 'Q8', 'Q3', 'GLE', 'GLC', 'GLS', 'GLA'].some(m => car.model?.includes(m))
  const isSedan = car.model && ['City', 'Amaze', 'Jazz', 'Camry', 'Glanza', 'Swift', 'Baleno', '3 Series', 'A6', 'E-Class'].some(m => car.model?.includes(m))
  const isOffroad = car.model && ['Thar', 'Defender', 'Fortuner'].some(m => car.model?.includes(m))

  // Body dimensions based on car type
  let bodyWidth, bodyHeight, bodyLength, groundClearance, wheelRadius, wheelWidth
  if (isOffroad) {
    bodyWidth = 1.9; bodyHeight = 1.1; bodyLength = 3.6; groundClearance = 0.9; wheelRadius = 0.45; wheelWidth = 0.35
  } else if (isSUV) {
    bodyWidth = 1.85; bodyHeight = 0.8; bodyLength = 3.8; groundClearance = 0.7; wheelRadius = 0.38; wheelWidth = 0.26
  } else {
    bodyWidth = 1.75; bodyHeight = 0.55; bodyLength = 4.2; groundClearance = 0.5; wheelRadius = 0.33; wheelWidth = 0.22
  }

  // Brand color mapping
  const brandColors = {
    'Mahindra': 0xDC2626,
    'Honda': 0xEF4444,
    'Maruti Suzuki': 0x2563EB,
    'Land Rover': 0x475569,
    'Toyota': 0xD97706,
    'BMW': 0x1D4ED8,
    'Audi': 0x0284C7,
    'Mercedes-Benz': 0x1E293B,
  }
  const primaryColor = brandColors[car.make] || 0x64748b

  // Materials
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: primaryColor,
    metalness: isSedan ? 0.9 : 0.6,
    roughness: isSedan ? 0.1 : 0.3,
    transparent: explode > 0.5,
    opacity: explode > 0.5 ? 0.3 : 1
  })

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a5f,
    metalness: 0,
    roughness: 0,
    transmission: 0.85,
    thickness: 0.01,
    transparent: true,
    opacity: 0.7,
    ior: 1.5
  })

  const interiorMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.2,
    roughness: 0.8
  })

  const engineMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.2
  })

  const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.1,
    roughness: 0.9
  })

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.7,
    roughness: 0.3
  })

  const exhaustMaterial = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.9,
    roughness: 0.1
  })

  // === CHASSIS / FRAME ===
  const chassisGeo = new THREE.BoxGeometry(bodyLength * 0.9, 0.15, bodyWidth * 0.85)
  const chassis = new THREE.Mesh(chassisGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.5 }))
  chassis.position.set(0, groundClearance - 0.1, 0)
  chassis.castShadow = true
  chassis.receiveShadow = true
  group.add(chassis)

  // === ENGINE (Front) ===
  const engineGroup = new THREE.Group()
  const engineGeo = new THREE.BoxGeometry(0.7, 0.55, 0.65)
  const engine = new THREE.Mesh(engineGeo, engineMaterial)
  engine.position.set(bodyLength * 0.38 + explode * 0.8, groundClearance + 0.35, 0)
  engine.castShadow = true
  engineGroup.add(engine)

  // Engine details - cylinder heads
  const headGeo = new THREE.BoxGeometry(0.15, 0.12, 0.6)
  for (let i = -1; i <= 1; i += 2) {
    const head = new THREE.Mesh(headGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
    head.position.set(bodyLength * 0.38 + explode * 0.8, groundClearance + 0.65, i * 0.2)
    head.castShadow = true
    engineGroup.add(head)
  }

  // Intake manifold
  const intakeGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.3, 8)
  const intake = new THREE.Mesh(intakeGeo, new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 }))
  intake.position.set(bodyLength * 0.38 + explode * 0.8, groundClearance + 0.85, 0)
  intake.rotation.x = Math.PI / 2
  intake.castShadow = true
  engineGroup.add(intake)

  // Turbo/Exhaust manifold
  const turboGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.2, 8)
  const turbo = new THREE.Mesh(turboGeo, exhaustMaterial)
  turbo.position.set(bodyLength * 0.38 + explode * 0.8 + 0.3, groundClearance + 0.4, 0.35)
  turbo.rotation.z = Math.PI / 2
  turbo.castShadow = true
  engineGroup.add(turbo)

  group.add(engineGroup)

  // === TRANSMISSION ===
  const transGeo = new THREE.BoxGeometry(0.4, 0.35, 0.4)
  const transmission = new THREE.Mesh(transGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
  transmission.position.set(bodyLength * 0.15 + explode * 0.5, groundClearance + 0.25, 0)
  transmission.castShadow = true
  group.add(transmission)

  // === DRIVESHAFT ===
  const driveshaftGeo = new THREE.CylinderGeometry(0.04, 0.04, bodyLength * 0.4, 8)
  const driveshaft = new THREE.Mesh(driveshaftGeo, new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.2 }))
  driveshaft.position.set(0, groundClearance + 0.15, 0)
  driveshaft.rotation.z = Math.PI / 2
  driveshaft.castShadow = true
  group.add(driveshaft)

  // === DIFFERENTIAL (Rear) ===
  const diffGeo = new THREE.SphereGeometry(0.18, 16, 12)
  const differential = new THREE.Mesh(diffGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
  differential.position.set(-bodyLength * 0.35, groundClearance + 0.15, 0)
  differential.castShadow = true
  group.add(differential)

  // === SUSPENSION ===
  const suspensionMaterial = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 })
  const springGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.25, 8)

  const suspensionPositions = [
    [bodyLength * 0.35, groundClearance + 0.05, bodyWidth * 0.42],
    [bodyLength * 0.35, groundClearance + 0.05, -bodyWidth * 0.42],
    [-bodyLength * 0.35, groundClearance + 0.05, bodyWidth * 0.42],
    [-bodyLength * 0.35, groundClearance + 0.05, -bodyWidth * 0.42],
  ]

  suspensionPositions.forEach(([x, y, z]) => {
    const spring = new THREE.Mesh(springGeo, suspensionMaterial)
    spring.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), y + explode * 0.2, z)
    spring.castShadow = true
    group.add(spring)

    // Control arms
    const armGeo = new THREE.BoxGeometry(0.25, 0.03, 0.03)
    const arm = new THREE.Mesh(armGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
    arm.position.set(x + (x > 0 ? explode * 0.2 : -explode * 0.2), y - 0.02, z)
    arm.castShadow = true
    group.add(arm)
  })

  // === BRAKES ===
  const brakeGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.025, 16)
  const caliperGeo = new THREE.BoxGeometry(0.08, 0.12, 0.06)
  const caliperMaterial = new THREE.MeshStandardMaterial({
    color: car.make === 'BMW' || car.make === 'Mercedes-Benz' ? 0xef4444 : 0xf97316,
    metalness: 0.8,
    roughness: 0.2
  })

  suspensionPositions.forEach(([x, y, z]) => {
    const rotor = new THREE.Mesh(brakeGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
    rotor.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), groundClearance + 0.02, z)
    rotor.rotation.x = Math.PI / 2
    rotor.castShadow = true
    group.add(rotor)

    const caliper = new THREE.Mesh(caliperGeo, caliperMaterial)
    caliper.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3) + 0.1, groundClearance + 0.02, z + 0.08)
    caliper.castShadow = true
    group.add(caliper)
  })

  // === WHEELS ===
  const wheelPositions = [
    [bodyLength * 0.35, groundClearance, bodyWidth * 0.45],
    [bodyLength * 0.35, groundClearance, -bodyWidth * 0.45],
    [-bodyLength * 0.35, groundClearance, bodyWidth * 0.45],
    [-bodyLength * 0.35, groundClearance, -bodyWidth * 0.45],
  ]

  wheelPositions.forEach(([x, y, z]) => {
    // Tire
    const tireGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 24)
    const tire = new THREE.Mesh(tireGeo, wheelMaterial)
    tire.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), y, z)
    tire.rotation.z = Math.PI / 2
    tire.castShadow = true
    tire.receiveShadow = true
    group.add(tire)

    // Rim
    const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.7, wheelRadius * 0.7, wheelWidth + 0.02, 16)
    const rim = new THREE.Mesh(rimGeo, rimMaterial)
    rim.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), y, z)
    rim.rotation.z = Math.PI / 2
    rim.castShadow = true
    group.add(rim)

    // Rim spokes
    for (let i = 0; i < 5; i++) {
      const spokeGeo = new THREE.BoxGeometry(wheelRadius * 1.3, 0.02, 0.015)
      const spoke = new THREE.Mesh(spokeGeo, rimMaterial)
      spoke.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), y, z)
      spoke.rotation.z = Math.PI / 2 + (i * Math.PI * 2 / 5)
      spoke.castShadow = true
      group.add(spoke)
    }

    // Center cap
    const capGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16)
    const cap = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: primaryColor, metalness: 0.9, roughness: 0.1 }))
    cap.position.set(x + (x > 0 ? explode * 0.3 : -explode * 0.3), y, z + (z > 0 ? wheelWidth/2 + 0.015 : -wheelWidth/2 - 0.015))
    cap.rotation.z = Math.PI / 2
    cap.castShadow = true
    group.add(cap)
  })

  // === BODY SHELL ===
  const bodyGroup = new THREE.Group()

  // Main body
  const bodyGeo = new THREE.BoxGeometry(bodyLength, bodyHeight, bodyWidth)
  const body = new THREE.Mesh(bodyGeo, bodyMaterial)
  body.position.set(0, groundClearance + bodyHeight/2 + 0.1, 0)
  body.castShadow = true
  body.receiveShadow = true
  bodyGroup.add(body)

  // Roof / Cabin
  const roofLength = isSUV ? bodyLength * 0.55 : bodyLength * 0.45
  const roofHeight = isSUV ? 0.65 : 0.5
  const roofGeo = new THREE.BoxGeometry(roofLength, roofHeight, bodyWidth * 0.9)
  const roof = new THREE.Mesh(roofGeo, bodyMaterial)
  roof.position.set(isSUV ? -bodyLength * 0.05 : -bodyLength * 0.1, groundClearance + bodyHeight + roofHeight/2 + 0.05, 0)
  roof.castShadow = true
  roof.receiveShadow = true
  bodyGroup.add(roof)

  // Hood
  const hoodGeo = new THREE.BoxGeometry(bodyLength * 0.4, bodyHeight * 0.4, bodyWidth * 0.95)
  const hood = new THREE.Mesh(hoodGeo, bodyMaterial)
  hood.position.set(bodyLength * 0.3, groundClearance + bodyHeight * 0.7, 0)
  hood.castShadow = true
  hood.receiveShadow = true
  bodyGroup.add(hood)

  // Trunk / Rear
  const trunkGeo = new THREE.BoxGeometry(bodyLength * 0.35, bodyHeight * 0.5, bodyWidth * 0.9)
  const trunk = new THREE.Mesh(trunkGeo, bodyMaterial)
  trunk.position.set(-bodyLength * 0.4, groundClearance + bodyHeight * 0.75, 0)
  trunk.castShadow = true
  trunk.receiveShadow = true
  bodyGroup.add(trunk)

  // === GLASS / WINDOWS ===
  const glassGroup = new THREE.Group()

  // Windshield
  const wsGeo = new THREE.BoxGeometry(0.05, roofHeight * 0.9, bodyWidth * 0.85)
  const windshield = new THREE.Mesh(wsGeo, glassMaterial)
  windshield.position.set(bodyLength * 0.1, groundClearance + bodyHeight + roofHeight/2 + 0.05, 0)
  windshield.rotation.y = -0.5
  glassGroup.add(windshield)

  // Rear window
  const rwGeo = new THREE.BoxGeometry(0.05, roofHeight * 0.7, bodyWidth * 0.8)
  const rearWindow = new THREE.Mesh(rwGeo, glassMaterial)
  rearWindow.position.set(-bodyLength * 0.4 + 0.05, groundClearance + bodyHeight + roofHeight/2 + 0.05, 0)
  rearWindow.rotation.y = 0.4
  glassGroup.add(rearWindow)

  // Side windows
  const swGeo = new THREE.BoxGeometry(roofLength * 0.9, roofHeight * 0.65, 0.03)
  ;[-1, 1].forEach(side => {
    const sideWindow = new THREE.Mesh(swGeo, glassMaterial)
    sideWindow.position.set(isSUV ? -bodyLength * 0.05 : -bodyLength * 0.1, groundClearance + bodyHeight + roofHeight * 0.6, side * bodyWidth * 0.46)
    glassGroup.add(sideWindow)
  })

  bodyGroup.add(glassGroup)

  // === INTERIOR ===
  const interiorGroup = new THREE.Group()

  // Seats
  const seatGeo = new THREE.BoxGeometry(0.5, 0.6, 0.45)
  const seatPositions = [
    [bodyLength * 0.05, groundClearance + bodyHeight + 0.3, bodyWidth * 0.28],
    [bodyLength * 0.05, groundClearance + bodyHeight + 0.3, -bodyWidth * 0.28],
    [-bodyLength * 0.15, groundClearance + bodyHeight + 0.3, bodyWidth * 0.28],
    [-bodyLength * 0.15, groundClearance + bodyHeight + 0.3, -bodyWidth * 0.28],
  ]

  seatPositions.forEach(([x, y, z]) => {
    const seat = new THREE.Mesh(seatGeo, interiorMaterial)
    seat.position.set(x, y, z)
    seat.castShadow = true
    interiorGroup.add(seat)

    // Seat back
    const backGeo = new THREE.BoxGeometry(0.5, 0.7, 0.08)
    const back = new THREE.Mesh(backGeo, interiorMaterial)
    back.position.set(x, y + 0.35, z)
    back.castShadow = true
    interiorGroup.add(back)
  })

  // Dashboard
  const dashGeo = new THREE.BoxGeometry(0.3, 0.4, bodyWidth * 0.85)
  const dashboard = new THREE.Mesh(dashGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.1, roughness: 0.9 }))
  dashboard.position.set(bodyLength * 0.18, groundClearance + bodyHeight + 0.2, 0)
  interiorGroup.add(dashboard)

  // Steering wheel
  const wheelGeo = new THREE.TorusGeometry(0.12, 0.02, 8, 16)
  const steering = new THREE.Mesh(wheelGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.5 }))
  steering.position.set(bodyLength * 0.18, groundClearance + bodyHeight + 0.35, bodyWidth * 0.25)
  steering.rotation.x = Math.PI / 2
  interiorGroup.add(steering)

  // Center console
  const consoleGeo = new THREE.BoxGeometry(0.4, 0.5, 0.15)
  const console = new THREE.Mesh(consoleGeo, interiorMaterial)
  console.position.set(bodyLength * 0.0, groundClearance + bodyHeight + 0.25, 0)
  interiorGroup.add(console)

  bodyGroup.add(interiorGroup)

  // === LIGHTS ===
  // Headlights
  const hlGeo = new THREE.BoxGeometry(0.1, 0.12, 0.35)
  const hlMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffee,
    metalness: 0,
    roughness: 0,
    transmission: 0.9,
    transparent: true,
    opacity: 0.9
  })
  ;[-1, 1].forEach(side => {
    const hl = new THREE.Mesh(hlGeo, hlMaterial)
    hl.position.set(bodyLength * 0.5, groundClearance + bodyHeight * 0.6, side * bodyWidth * 0.52)
    hl.castShadow = false
    bodyGroup.add(hl)

    // LED strip
    const ledGeo = new THREE.BoxGeometry(0.35, 0.02, 0.02)
    const led = new THREE.Mesh(ledGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }))
    led.position.set(bodyLength * 0.48, groundClearance + bodyHeight * 0.5, side * bodyWidth * 0.52)
    bodyGroup.add(led)
  })

  // Taillights
  const tlGeo = new THREE.BoxGeometry(0.08, 0.15, 0.3)
  const tlMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xff3333,
    metalness: 0,
    roughness: 0,
    transmission: 0.8,
    transparent: true,
    opacity: 0.8
  })
  ;[-1, 1].forEach(side => {
    const tl = new THREE.Mesh(tlGeo, tlMaterial)
    tl.position.set(-bodyLength * 0.5, groundClearance + bodyHeight * 0.65, side * bodyWidth * 0.48)
    bodyGroup.add(tl)
  })

  // === EXHAUST ===
  const exhaustGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8)
  const exhaust = new THREE.Mesh(exhaustGeo, exhaustMaterial)
  exhaust.position.set(-bodyLength * 0.5, groundClearance + 0.1, bodyWidth * 0.35)
  exhaust.rotation.z = Math.PI / 2
  exhaust.castShadow = true
  bodyGroup.add(exhaust)

  // Dual exhaust for premium
  if (['BMW', 'Mercedes-Benz', 'Audi', 'Land Rover'].includes(car.make)) {
    const exhaust2 = new THREE.Mesh(exhaustGeo, exhaustMaterial)
    exhaust2.position.set(-bodyLength * 0.5, groundClearance + 0.1, -bodyWidth * 0.35)
    exhaust2.rotation.z = Math.PI / 2
    exhaust2.castShadow = true
    bodyGroup.add(exhaust2)
  }

  // === GRILLE ===
  const grilleGeo = new THREE.BoxGeometry(0.05, bodyHeight * 0.5, bodyWidth * 0.6)
  const grille = new THREE.Mesh(grilleGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.3, roughness: 0.7 }))
  grille.position.set(bodyLength * 0.5, groundClearance + bodyHeight * 0.55, 0)
  bodyGroup.add(grille)

  // Grille slats
  for (let i = -2; i <= 2; i++) {
    const slatGeo = new THREE.BoxGeometry(0.03, bodyHeight * 0.45, 0.015)
    const slat = new THREE.Mesh(slatGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }))
    slat.position.set(bodyLength * 0.51, groundClearance + bodyHeight * 0.55, i * bodyWidth * 0.12)
    bodyGroup.add(slat)
  }

  // Brand-specific grille pattern
  if (car.make === 'BMW') {
    // Kidney grille
    const kidneyGeo = new THREE.BoxGeometry(0.04, 0.25, 0.18)
    ;[-1, 1].forEach(side => {
      const kidney = new THREE.Mesh(kidneyGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.2, roughness: 0.8 }))
      kidney.position.set(bodyLength * 0.51, groundClearance + bodyHeight * 0.55, side * 0.12)
      bodyGroup.add(kidney)
    })
  } else if (car.make === 'Audi') {
    // Single frame grille
    const frameGeo = new THREE.BoxGeometry(0.04, bodyHeight * 0.55, bodyWidth * 0.7)
    const frame = new THREE.Mesh(frameGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.5 }))
    frame.position.set(bodyLength * 0.51, groundClearance + bodyHeight * 0.55, 0)
    bodyGroup.add(frame)
  } else if (car.make === 'Mercedes-Benz') {
    // Diamond grille
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        const diamondGeo = new THREE.BoxGeometry(0.03, 0.06, 0.06)
        const diamond = new THREE.Mesh(diamondGeo, new THREE.MeshStandardMaterial({ color: 0xc0a060, metalness: 0.8, roughness: 0.2 }))
        diamond.position.set(bodyLength * 0.51, groundClearance + bodyHeight * 0.55 + y * 0.1, x * 0.15)
        diamond.rotation.z = Math.PI / 4
        bodyGroup.add(diamond)
      }
    }
  }

  // Position body group with explode
  bodyGroup.position.set(explode * 0.5, explode * 0.3, 0)
  group.add(bodyGroup)

  // === AERO ELEMENTS ===
  // Roof rails for SUVs
  if (isSUV || isOffroad) {
    const railGeo = new THREE.BoxGeometry(roofLength * 0.9, 0.04, 0.04)
    ;[-1, 1].forEach(side => {
      const rail = new THREE.Mesh(railGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.5 }))
      rail.position.set(isSUV ? -bodyLength * 0.05 : -bodyLength * 0.1, groundClearance + bodyHeight + roofHeight + 0.02, side * bodyWidth * 0.47)
      rail.castShadow = true
      group.add(rail)
    })
  }

  // Spoiler for sedans/sport
  if (isSedan || ['3 Series', 'A6', 'E-Class'].some(m => car.model?.includes(m))) {
    const spoilerGeo = new THREE.BoxGeometry(bodyWidth * 0.8, 0.03, 0.15)
    const spoiler = new THREE.Mesh(spoilerGeo, bodyMaterial)
    spoiler.position.set(-bodyLength * 0.5 + 0.1, groundClearance + bodyHeight + roofHeight - 0.05, 0)
    spoiler.rotation.x = -0.3
    spoiler.castShadow = true
    group.add(spoiler)
  }

  // Off-road elements for Thar/Defender
  if (isOffroad) {
    // Snorkel
    const snorkelGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8)
    const snorkel = new THREE.Mesh(snorkelGeo, bodyMaterial)
    snorkel.position.set(bodyLength * 0.4, groundClearance + bodyHeight + roofHeight * 0.6, bodyWidth * 0.48)
    snorkel.castShadow = true
    group.add(snorkel)

    // Roof rack
    const rackGeo = new THREE.BoxGeometry(bodyLength * 0.5, 0.05, bodyWidth * 0.6)
    const rack = new THREE.Mesh(rackGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.3, roughness: 0.7 }))
    rack.position.set(-bodyLength * 0.05, groundClearance + bodyHeight + roofHeight + 0.05, 0)
    rack.castShadow = true
    group.add(rack)
  }

  // === FUEL TANK ===
  const tankGeo = new THREE.BoxGeometry(0.5, 0.25, 0.4)
  const tank = new THREE.Mesh(tankGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 }))
  tank.position.set(-bodyLength * 0.2, groundClearance + 0.1, 0)
  tank.castShadow = true
  group.add(tank)

  // === BATTERY (for hybrids) ===
  if (car.fuelType && car.fuelType.includes('Hybrid')) {
    const batteryGeo = new THREE.BoxGeometry(0.6, 0.15, 0.5)
    const battery = new THREE.Mesh(batteryGeo, new THREE.MeshStandardMaterial({ color: 0x059669, metalness: 0.3, roughness: 0.7 }))
    battery.position.set(-bodyLength * 0.15, groundClearance + 0.05, 0)
    battery.castShadow = true
    group.add(battery)

    // High voltage cables
    const cableGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.8, 8)
    const cable = new THREE.Mesh(cableGeo, new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.1, roughness: 0.9 }))
    cable.position.set(-bodyLength * 0.15, groundClearance + 0.2, 0.28)
    cable.rotation.z = Math.PI / 2
    group.add(cable)
  }

  return group
}

const CarModel = ({ car, explode }) => {
  const groupRef = useRef(null)
  const carModel = useMemo(() => createCarModel(car, explode), [car, explode])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05
      // Subtle rotation for showcase
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  return (
    <group ref={groupRef} dispose={null}>
      {carModel}
    </group>
  )
}

export default function CarViewer({ car, onClose }) {
  const [viewMode, setViewMode] = useState('3d')
  const [explode, setExplode] = useState(0)
  const [showSpecs, setShowSpecs] = useState(true)

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-950 via-black to-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
      {/* Top Header / Toggle Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-30 pointer-events-none">
        <div className="pointer-events-auto">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase block mb-1">
            {car.category} Series Showcase
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-white">
            {car.make} <span style={{ color: car.brandColor || '#3B82F6' }}>{car.model}</span>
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
              <span className="text-xs font-semibold text-blue-400 uppercase">X-Ray:</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explode}
                onChange={(e) => setExplode(parseFloat(e.target.value))}
                className="w-24 accent-blue-500 cursor-pointer"
              />
              <span className="text-xs font-mono text-blue-400 w-10 text-right">{Math.round(explode * 100)}%</span>
            </div>
          )}

          <button
            onClick={() => setShowSpecs(!showSpecs)}
            className={`p-3 rounded-xl bg-black/80 backdrop-blur-xl border border-white/20 transition-all ${
              showSpecs ? 'bg-blue-600/50' : 'text-gray-400 hover:text-white'
            }`}
            title="Toggle Specs"
          >
            📊
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative w-full h-full">
        {viewMode === '3d' ? (
          <Canvas shadows camera={{ position: [5, 4, 6], fov: 35 }}>
            <color attach="background" args={['#030712']} />
            <ambientLight intensity={0.6} />
            <spotLight position={[10, 15, 10]} angle={0.25} penumbra={1} intensity={2} castShadow />
            <pointLight position={[-10, 5, -10]} intensity={1} color="#60A5FA" />
            <pointLight position={[10, 5, 10]} intensity={0.8} color="#FBBF24" />
            <Stars radius={100} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />
            <Environment preset="city" />
            <CarModel car={car} explode={explode} />
            <ContactShadows position={[0, 0, 0]} opacity={0.6} scale={15} blur={3} far={5} />
            <OrbitControls
              enablePan={true}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2}
              minZoom={2}
              maxZoom={15}
            />
            <CameraShake intensity={0.008} />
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
      {showSpecs && (
        <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 z-30 shadow-2xl animate-slide-up">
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
              <p className="text-base font-bold text-emerald-400">{car.stats?.power || car.power}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Torque</p>
              <p className="text-base font-bold text-amber-400">{car.stats?.torque || car.torque}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Transmission</p>
              <p className="text-base font-bold text-white">{car.stats?.transmission || car.transmission}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Fuel Type</p>
              <p className="text-base font-bold text-white">{car.stats?.fuelType || car.fuelType}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Color</p>
              <p className="text-base font-bold text-white">{car.color}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
      `}</style>
    </div>
  )
}