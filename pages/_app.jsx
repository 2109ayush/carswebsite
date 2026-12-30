import '../styles/globals.css'
import { useState } from 'react'

export default function App({ Component, pageProps }) {
  const [selectedCar, setSelectedCar] = useState(null)

  return (
    <div className="min-h-screen bg-primary text-white">
      <Component {...pageProps} />
    </div>
  )
}