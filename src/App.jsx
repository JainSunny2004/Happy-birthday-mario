import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import LandingScreen from './components/LandingScreen.jsx'
import MapReveal from './components/MapReveal.jsx'
import BountyPoster from './components/BountyPoster.jsx'

export default function App() {
  const [view, setView] = useState('landing') // 'landing' | 'map' | 'bounty'

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' && (
        <LandingScreen key="landing" onOpen={() => setView('map')} />
      )}
      {view === 'map' && (
        <MapReveal key="map" onBounty={() => setView('bounty')} onBack={() => setView('landing')} />
      )}
      {view === 'bounty' && (
        <BountyPoster key="bounty" onBack={() => setView('map')} />
      )}
    </AnimatePresence>
  )
}
