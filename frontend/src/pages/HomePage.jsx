import { useState } from 'react'
import Navbar from '../components/common/Navbar'
import BackgroundDecor from '../components/home/BackgroundDecor'
import HeroSection from '../components/home/HeroSection'
import ResearchPromptBar from '../components/home/ResearchPromptBar'
import FeaturesGrid from '../components/home/FeaturesGrid'
import HowItWorks from '../components/home/HowItWorks'
import BottomStatsBanner from '../components/home/BottomStatsBanner'

export default function HomePage() {
  const [activeNav, setActiveNav] = useState('Home')

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-frost-white text-ink-primary">
      <BackgroundDecor />

      <div>
        <Navbar activeSection={activeNav} onSelectNav={setActiveNav} />

        <main>
          <HeroSection />
          <ResearchPromptBar />
          <FeaturesGrid />
          <HowItWorks />
        </main>
      </div>

      <BottomStatsBanner />
    </div>
  )
}
