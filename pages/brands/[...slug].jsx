'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRouter } from 'next/router'

const CarViewer = dynamic(() => import('../../src/components/CarViewer'), { ssr: false })

const brandData = {
  'mahindra': {
    name: 'Mahindra',
    models: [
      { id: 'mahindra-thar', name: 'Thar', image: 'https://images.unsplash.com/photo-1645290112743-d5b9c2c1b5c6?auto=format&fit=crop&w=1200&q=80', price: '₹10.98 - 16.94 Lakh', engine: '2.2L mHawk Turbo Diesel', mileage: '15.2 kmpl', power: '130 bhp', torque: '300 Nm', transmission: 'Automatic / Manual', fuelType: 'Diesel / Petrol', color: 'Red Rage', category: 'Indian' },
      { id: 'mahindra-xuv700', name: 'XUV700', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80', price: '₹14.03 - 26.18 Lakh', engine: '2.0L mStallion Turbo Petrol', mileage: '15.4 kmpl', power: '200 bhp', torque: '380 Nm', transmission: 'Automatic / Manual', fuelType: 'Petrol', color: 'Napoli Black', category: 'Indian' },
      { id: 'mahindra-scorpio-n', name: 'Scorpio-N', image: 'https://images.unsplash.com/photo-1605670373822-18d8d5e8a8b5?auto=format&fit=crop&w=1200&q=80', price: '₹13.26 - 24.54 Lakh', engine: '2.2L mHawk Turbo Diesel', mileage: '15.8 kmpl', power: '175 bhp', torque: '400 Nm', transmission: 'Automatic / Manual', fuelType: 'Diesel', color: 'Dune Brown', category: 'Indian' },
      { id: 'mahindra-bolero', name: 'Bolero Neo', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹9.63 - 11.50 Lakh', engine: '1.5L mHawk Diesel', mileage: '17.3 kmpl', power: '100 bhp', torque: '260 Nm', transmission: 'Manual', fuelType: 'Diesel', color: 'Highway Red', category: 'Indian' },
      { id: 'mahindra-xuv300', name: 'XUV300', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹8.41 - 14.07 Lakh', engine: '1.2L Turbo Petrol', mileage: '18.2 kmpl', power: '110 bhp', torque: '200 Nm', transmission: 'AMT / Manual', fuelType: 'Petrol', color: 'Aqua Marine', category: 'Indian' },
    ],
    color: '#DC2626',
    gradient: 'from-red-900 via-red-600 to-black',
    accent: 'rgba(220, 38, 38, 0.3)',
  },
  'honda': {
    name: 'Honda',
    models: [
      { id: 'honda-city', name: 'City', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹11.63 - 16.11 Lakh', engine: '1.5L i-VTEC Petrol', mileage: '17.8 kmpl', power: '119 bhp', torque: '145 Nm', transmission: 'CVT / Manual', fuelType: 'Petrol', color: 'Radiant Red Metallic', category: 'Indian' },
      { id: 'honda-amaze', name: 'Amaze', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80', price: '₹7.05 - 9.75 Lakh', engine: '1.2L i-VTEC Petrol', mileage: '18.6 kmpl', power: '90 bhp', torque: '110 Nm', transmission: 'CVT / Manual', fuelType: 'Petrol', color: 'Golden Brown Metallic', category: 'Indian' },
      { id: 'honda-elevate', name: 'Elevate', image: 'https://images.unsplash.com/photo-1645290112743-d5b9c2c1b5c6?auto=format&fit=crop&w=1200&q=80', price: '₹11.58 - 16.20 Lakh', engine: '1.5L i-VTEC Petrol', mileage: '15.3 kmpl', power: '119 bhp', torque: '145 Nm', transmission: 'CVT / Manual', fuelType: 'Petrol', color: 'Phoenix Orange', category: 'Indian' },
      { id: 'honda-jazz', name: 'Jazz', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹7.65 - 9.95 Lakh', engine: '1.2L i-VTEC Petrol', mileage: '16.6 kmpl', power: '90 bhp', torque: '110 Nm', transmission: 'CVT / Manual', fuelType: 'Petrol', color: 'Meteoroid Grey', category: 'Indian' },
      { id: 'honda-wrv', name: 'WR-V', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹9.10 - 12.30 Lakh', engine: '1.2L i-VTEC Petrol', mileage: '16.5 kmpl', power: '90 bhp', torque: '110 Nm', transmission: 'Manual', fuelType: 'Petrol', color: 'Platinum White Pearl', category: 'Indian' },
    ],
    color: '#EF4444',
    gradient: 'from-red-700 via-orange-600 to-black',
    accent: 'rgba(239, 68, 68, 0.3)',
  },
  'maruti-suzuki': {
    name: 'Maruti Suzuki',
    models: [
      { id: 'suzuki-brezza', name: 'Brezza', image: 'https://images.unsplash.com/photo-1645290112743-d5b9c2c1b5c6?auto=format&fit=crop&w=1200&q=80', price: '₹8.29 - 14.14 Lakh', engine: '1.5L K15C DualJet', mileage: '19.89 kmpl', power: '102 bhp', torque: '137 Nm', transmission: 'Manual / Automatic', fuelType: 'Petrol', color: 'Brave Khaki', category: 'Indian' },
      { id: 'suzuki-swift', name: 'Swift', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80', price: '₹5.99 - 9.03 Lakh', engine: '1.2L K12N DualJet', mileage: '22.56 kmpl', power: '90 bhp', torque: '113 Nm', transmission: 'AMT / Manual', fuelType: 'Petrol', color: 'Pearl Midnight Blue', category: 'Indian' },
      { id: 'suzuki-baleno', name: 'Baleno', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹6.61 - 9.88 Lakh', engine: '1.2L K12N DualJet', mileage: '22.94 kmpl', power: '90 bhp', torque: '113 Nm', transmission: 'AMT / Manual', fuelType: 'Petrol', color: 'Nexa Blue', category: 'Indian' },
      { id: 'suzuki-grand-vitara', name: 'Grand Vitara', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹10.70 - 19.95 Lakh', engine: '1.5L K15C Hybrid', mileage: '27.97 kmpl', power: '115 bhp', torque: '138 Nm', transmission: 'e-CVT / Manual', fuelType: 'Hybrid', color: 'Splendid Silver', category: 'Indian' },
      { id: 'suzuki-ertiga', name: 'Ertiga', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹8.64 - 13.08 Lakh', engine: '1.5L K15C DualJet', mileage: '20.51 kmpl', power: '102 bhp', torque: '137 Nm', transmission: 'Automatic / Manual', fuelType: 'Petrol', color: 'Pearl Arctic White', category: 'Indian' },
    ],
    color: '#2563EB',
    gradient: 'from-blue-900 via-blue-600 to-black',
    accent: 'rgba(37, 99, 235, 0.3)',
  },
  'land-rover': {
    name: 'Land Rover',
    models: [
      { id: 'range-rover-velar', name: 'Range Rover Velar', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80', price: '₹94.30 Lakh', engine: '2.0L Petrol / Diesel', mileage: '13.1 kmpl', power: '247 bhp', torque: '365 Nm', transmission: 'Automatic', fuelType: 'Diesel / Petrol', color: 'Zadar Grey', category: 'Premium' },
      { id: 'range-rover-sport', name: 'Range Rover Sport', image: 'https://images.unsplash.com/photo-1605670373822-18d8d5e8a8b5?auto=format&fit=crop&w=1200&q=80', price: '₹1.64 - 1.84 Crore', engine: '3.0L I6 Turbo', mileage: '12.5 kmpl', power: '355 bhp', torque: '500 Nm', transmission: 'Automatic', fuelType: 'Diesel / Petrol', color: 'Charente Grey', category: 'Premium' },
      { id: 'range-rover-evoque', name: 'Range Rover Evoque', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹67.90 - 74.60 Lakh', engine: '2.0L Turbo Petrol', mileage: '14.7 kmpl', power: '246 bhp', torque: '365 Nm', transmission: 'Automatic', fuelType: 'Petrol', color: 'Seoul Pearl Silver', category: 'Premium' },
      { id: 'discovery-sport', name: 'Discovery Sport', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹71.40 - 78.20 Lakh', engine: '2.0L Turbo Diesel', mileage: '14.2 kmpl', power: '187 bhp', torque: '430 Nm', transmission: 'Automatic', fuelType: 'Diesel', color: 'Firenze Red', category: 'Premium' },
      { id: 'defender', name: 'Defender 110', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80', price: '₹97.40 - 1.18 Crore', engine: '2.0L / 3.0L Turbo', mileage: '12.8 kmpl', power: '300 bhp', torque: '400 Nm', transmission: 'Automatic', fuelType: 'Diesel / Petrol', color: 'Gondwana Stone', category: 'Premium' },
    ],
    color: '#475569',
    gradient: 'from-slate-700 via-slate-500 to-black',
    accent: 'rgba(71, 85, 105, 0.4)',
  },
  'toyota': {
    name: 'Toyota',
    models: [
      { id: 'toyota-fortuner', name: 'Fortuner', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹33.43 - 51.44 Lakh', engine: '2.8L Diesel', mileage: '14.4 kmpl', power: '201 bhp', torque: '500 Nm', transmission: 'Manual / Automatic', fuelType: 'Diesel', color: 'Phantom Brown', category: 'Premium' },
      { id: 'toyota-innova', name: 'Innova Crysta', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80', price: '₹19.99 - 26.55 Lakh', engine: '2.4L Diesel', mileage: '12.9 kmpl', power: '148 bhp', torque: '343 Nm', transmission: 'Manual / Automatic', fuelType: 'Diesel', color: 'White Pearl Crystal Shine', category: 'Premium' },
      { id: 'toyota-hyryder', name: 'Urban Cruiser Hyryder', image: 'https://images.unsplash.com/photo-1645290112743-d5b9c2c1b5c6?auto=format&fit=crop&w=1200&q=80', price: '₹11.14 - 19.99 Lakh', engine: '1.5L K15C Hybrid', mileage: '27.97 kmpl', power: '115 bhp', torque: '138 Nm', transmission: 'e-CVT / Manual', fuelType: 'Hybrid', color: 'Cave Black', category: 'Premium' },
      { id: 'toyota-camry', name: 'Camry Hybrid', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80', price: '₹46.17 Lakh', engine: '2.5L Hybrid', mileage: '19.16 kmpl', power: '215 bhp', torque: '221 Nm', transmission: 'e-CVT', fuelType: 'Hybrid', color: 'Platinum White Pearl', category: 'Premium' },
      { id: 'toyota-glanza', name: 'Glanza', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹6.81 - 9.92 Lakh', engine: '1.2L K12N DualJet', mileage: '22.94 kmpl', power: '90 bhp', torque: '113 Nm', transmission: 'AMT / Manual', fuelType: 'Petrol', color: 'Enticing Silver', category: 'Premium' },
    ],
    color: '#D97706',
    gradient: 'from-amber-800 via-amber-600 to-black',
    accent: 'rgba(217, 119, 6, 0.3)',
  },
  'bmw': {
    name: 'BMW',
    models: [
      { id: 'bmw-x5', name: 'X5', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', price: '₹93.90 Lakh - 1.07 Crore', engine: '3.0L Turbo Inline-6', mileage: '12 kmpl', power: '375 bhp', torque: '520 Nm', transmission: 'Steptronic Sport', fuelType: 'Diesel / Petrol', color: 'Phonic Blue', category: 'Luxury' },
      { id: 'bmw-x3', name: 'X3', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80', price: '₹67.50 - 73.50 Lakh', engine: '2.0L Turbo', mileage: '13.3 kmpl', power: '255 bhp', torque: '400 Nm', transmission: 'Steptronic Sport', fuelType: 'Diesel / Petrol', color: 'Carbon Black', category: 'Luxury' },
      { id: 'bmw-x7', name: 'X7', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80', price: '₹1.22 - 1.25 Crore', engine: '3.0L Turbo Inline-6', mileage: '11.2 kmpl', power: '375 bhp', torque: '520 Nm', transmission: 'Steptronic Sport', fuelType: 'Diesel / Petrol', color: 'Mineral White', category: 'Luxury' },
      { id: 'bmw-x1', name: 'X1', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹45.90 - 48.90 Lakh', engine: '2.0L Turbo', mileage: '14.8 kmpl', power: '189 bhp', torque: '280 Nm', transmission: 'Steptronic Sport', fuelType: 'Diesel / Petrol', color: 'Alpine White', category: 'Luxury' },
      { id: 'bmw-3series', name: '3 Series', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹46.90 - 53.50 Lakh', engine: '2.0L Turbo', mileage: '15.2 kmpl', power: '255 bhp', torque: '400 Nm', transmission: 'Steptronic Sport', fuelType: 'Petrol', color: 'Portimao Blue', category: 'Luxury' },
    ],
    color: '#1D4ED8',
    gradient: 'from-blue-950 via-blue-700 to-black',
    accent: 'rgba(29, 78, 216, 0.4)',
  },
  'audi': {
    name: 'Audi',
    models: [
      { id: 'audi-q7', name: 'Q7', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹84.70 - 92.30 Lakh', engine: '3.0L V6 TFSI', mileage: '11.2 kmpl', power: '335 bhp', torque: '500 Nm', transmission: 'Tiptronic', fuelType: 'Petrol', color: 'Navarra Blue', category: 'Luxury' },
      { id: 'audi-q5', name: 'Q5', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', price: '₹66.99 - 72.22 Lakh', engine: '2.0L TFSI', mileage: '13.4 kmpl', power: '249 bhp', torque: '370 Nm', transmission: 'S tronic', fuelType: 'Petrol', color: 'Mythos Black', category: 'Luxury' },
      { id: 'audi-q8', name: 'Q8', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹1.07 - 1.18 Crore', engine: '3.0L V6 TFSI', mileage: '10.5 kmpl', power: '335 bhp', torque: '500 Nm', transmission: 'Tiptronic', fuelType: 'Petrol', color: 'Daytona Grey', category: 'Luxury' },
      { id: 'audi-q3', name: 'Q3', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹44.89 - 50.34 Lakh', engine: '2.0L TFSI', mileage: '14.2 kmpl', power: '188 bhp', torque: '320 Nm', transmission: 'S tronic', fuelType: 'Petrol', color: 'Pulse Orange', category: 'Luxury' },
      { id: 'audi-a6', name: 'A6', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80', price: '₹65.41 - 71.41 Lakh', engine: '2.0L TFSI', mileage: '14.1 kmpl', power: '241 bhp', torque: '370 Nm', transmission: 'S tronic', fuelType: 'Petrol', color: 'Floret Silver', category: 'Luxury' },
    ],
    color: '#0284C7',
    gradient: 'from-sky-900 via-sky-600 to-black',
    accent: 'rgba(2, 132, 199, 0.4)',
  },
  'mercedes-benz': {
    name: 'Mercedes-Benz',
    models: [
      { id: 'mercedes-gle', name: 'GLE', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80', price: '₹96.40 Lakh - 1.15 Crore', engine: '2.0L / 3.0L Turbo', mileage: '12.4 kmpl', power: '265 - 362 bhp', torque: '550 - 700 Nm', transmission: '9G-TRONIC', fuelType: 'Diesel / Petrol', color: 'Obsidian Black', category: 'Luxury' },
      { id: 'mercedes-glc', name: 'GLC', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', price: '₹73.50 - 78.50 Lakh', engine: '2.0L Turbo', mileage: '12.8 kmpl', power: '255 bhp', torque: '400 Nm', transmission: '9G-TRONIC', fuelType: 'Petrol', color: 'High-Tech Silver', category: 'Luxury' },
      { id: 'mercedes-gls', name: 'GLS', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', price: '₹1.16 - 1.25 Crore', engine: '3.0L Turbo', mileage: '11.0 kmpl', power: '362 bhp', torque: '500 Nm', transmission: '9G-TRONIC', fuelType: 'Diesel / Petrol', color: 'Designo Diamond White', category: 'Luxury' },
      { id: 'mercedes-gla', name: 'GLA', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80', price: '₹48.50 - 52.50 Lakh', engine: '2.0L Turbo', mileage: '14.5 kmpl', power: '221 bhp', torque: '350 Nm', transmission: '8G-DCT', fuelType: 'Petrol', color: 'Polar White', category: 'Luxury' },
      { id: 'mercedes-eclass', name: 'E-Class', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', price: '₹72.50 - 81.50 Lakh', engine: '2.0L Turbo', mileage: '13.5 kmpl', power: '255 bhp', torque: '400 Nm', transmission: '9G-TRONIC', fuelType: 'Petrol', color: 'Hyacinth Red', category: 'Luxury' },
    ],
    color: '#1E293B',
    gradient: 'from-slate-900 via-slate-700 to-black',
    accent: 'rgba(30, 41, 59, 0.5)',
  },
}

export default function BrandModelsPage({ slug }) {
  const [brand, setBrand] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const slugValue = slug || router.query.slug
    if (slugValue && brandData[slugValue]) {
      setBrand(brandData[slugValue])
    } else if (typeof window !== 'undefined') {
      const pathParts = window.location.pathname.split('/').filter(Boolean)
      const pathSlug = pathParts[pathParts.length - 1]
      if (pathSlug && brandData[pathSlug]) {
        setBrand(brandData[pathSlug])
      }
    }
  }, [slug, router.query.slug])

  if (!brand) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400 font-mono text-sm">Loading {brand?.name || 'brand'}...</p>
        </div>
      </div>
    )
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const [viewMode, setViewMode] = useState('3d')
  const [explode, setExplode] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState(1)

  const currentModel = brand.models[currentIndex]

  useEffect(() => {
    setAnimating(true)
    setDirection(1)
    const timer = setTimeout(() => {
      setAnimating(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [currentIndex])

  const nextModel = () => {
    if (animating) return
    setDirection(1)
    setAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % brand.models.length)
      setAnimating(false)
    }, 400)
  }

  const prevModel = () => {
    if (animating) return
    setDirection(-1)
    setAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + brand.models.length) % brand.models.length)
      setAnimating(false)
    }, 400)
  }

  const brandGradient = `linear-gradient(to bottom right, ${brand.gradient.replace('from-', '').replace('via-', '').replace('to-', '')})`
  const accentColor = brand.accent

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated 3D Background with brand colors */}
      <div className="absolute inset-0" style={{ background: brand.gradient }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent)_0%,_transparent_70%)]" style={{ '--accent': accentColor }} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_transparent_0%,_rgba(255,255,255,0.02)_50%,_transparent_100%)]" style={{ transform: `translateX(${animating ? (direction > 0 ? '100%' : '-100%') : '0'}px)` }} />
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,_transparent_0%,_var(--accent)_50%,_transparent_100%)]" style={{ '--accent': accentColor, opacity: 0.05, animation: 'rotate 20s linear infinite' }} />

      <style jsx global>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <main className="relative z-10 min-h-screen flex flex-col px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/brands"
              className="p-2 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-gray-400 hover:text-white transition-all"
            >
              ←
            </Link>
            <div>
              <p className="text-xs font-mono text-blue-400 uppercase tracking-widest">{brand.name} Lineup</p>
              <h1 className="text-3xl font-black uppercase tracking-tight bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                {brand.name} Models
              </h1>
            </div>
          </div>
          <div className="text-sm font-mono text-gray-400">
            Model {currentIndex + 1} of {brand.models.length}
          </div>
        </header>

        {/* Main Showcase */}
        <div className="flex-1 relative flex items-center justify-center">
          <div
            className={`relative w-full max-w-7xl h-[75vh] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-gray-950 via-black to-gray-900 shadow-2xl transition-all duration-700 ${
              animating
                ? direction > 0
                  ? 'translate-x-full opacity-0 scale-95'
                  : '-translate-x-full opacity-0 scale-95'
                : 'translate-x-0 opacity-100 scale-100'
            }`}
          >
            {/* 3D Space Background for the car */}
            <div className="absolute inset-0 flex items-center justify-center p-4" style={{ background: `radial-gradient(ellipse at center, ${accentColor} 0%, transparent 70%)` }}>
              {viewMode === '3d' ? (
                <CarViewer
                  car={{
                    ...currentModel,
                    make: brand.name,
                    stats: {
                      power: currentModel.power,
                      torque: currentModel.torque,
                      transmission: currentModel.transmission,
                      fuelType: currentModel.fuelType,
                    },
                    brandColor: brand.color,
                    brandAccent: accentColor,
                  }}
                  onClose={() => {}}
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center bg-black p-8">
                  <img
                    src={currentModel.image}
                    alt={`${brand.name} ${currentModel.name}`}
                    className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />
                  <div className="absolute bottom-12 left-12 bg-black/70 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white">
                    <p className="text-sm font-semibold">📸 Official Studio Photography • {currentModel.color}</p>
                  </div>
                </div>
              )}
            </div>

            {/* View Mode Toggle Overlay */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-30 pointer-events-none">
              <div className="pointer-events-auto">
                <span className="text-xs font-mono tracking-widest text-blue-400 uppercase block mb-1">
                  {currentModel.category} Series
                </span>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                  {brand.name} <span style={{ color: brand.color }}>{currentModel.name}</span>
                </h2>
              </div>

              <div className="flex items-center gap-3 pointer-events-auto">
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
                    📸 Studio Photo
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

            {/* Specs HUD Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 z-30 shadow-2xl" style={{ borderColor: `rgba(255,255,255,0.2)`, boxShadow: `0 25px 50px -12px ${accentColor}` }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Price Range</p>
                  <p className="text-xl font-extrabold text-white">{currentModel.price}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Engine Specs</p>
                  <p className="text-base font-bold" style={{ color: brand.color }}>{currentModel.engine}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Mileage</p>
                  <p className="text-base font-bold text-white">{currentModel.mileage}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Power Output</p>
                  <p className="text-base font-bold text-emerald-400">{currentModel.power}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevModel}
            disabled={animating}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 text-white z-40 transition-transform active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ←
          </button>
          <button
            onClick={nextModel}
            disabled={animating}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 text-white z-40 transition-transform active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>

        {/* Thumbnail Selector */}
        <footer className="px-6 py-8 border-t border-white/10 bg-black/80 flex items-center justify-center gap-4 overflow-x-auto">
          {brand.models.map((model, idx) => (
            <button
              key={model.id}
              onClick={() => {
                if (idx !== currentIndex) {
                  setDirection(idx > currentIndex ? 1 : -1)
                  setAnimating(true)
                  setTimeout(() => {
                    setCurrentIndex(idx)
                    setAnimating(false)
                  }, 400)
                }
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                currentIndex === idx
                  ? 'bg-gradient-to-r from-gray-200 to-gray-400 text-black shadow-lg scale-105'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`} style={currentIndex === idx ? { borderColor: brand.color } : {}}
            >
              {model.name}
            </button>
          ))}
        </footer>
      </main>
    </div>
  )
}

export async function getStaticPaths() {
  const brandSlugs = [
    'mahindra', 'honda', 'maruti-suzuki', 'land-rover',
    'toyota', 'bmw', 'audi', 'mercedes-benz'
  ]

  return {
    paths: brandSlugs.map(slug => ({ params: { slug: [slug] } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const slug = params.slug?.[0]
  const brand = brandData[slug]

  if (!brand) {
    return { notFound: true }
  }

  return {
    props: {
      slug,
      brand
    }
  }
}