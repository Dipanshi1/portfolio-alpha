import { createFileRoute } from '@tanstack/react-router'
import { CanvasSpotlight } from '@/components/CanvasSpotlight'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { SelectedWork } from '@/components/SelectedWork'
import { HowIWork } from '@/components/HowIWork'
import { ToolsStrip } from '@/components/ToolsStrip'
import { Background } from '@/components/Background'
import { Footer } from '@/components/Footer'
import { useGlobalSpotlight } from '@/hooks/useGlobalSpotlight'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  useGlobalSpotlight()

  return (
    <div className="relative min-h-svh overflow-x-clip bg-background text-foreground">
      <CanvasSpotlight />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <Services />
        <SelectedWork />
        <HowIWork />
        <ToolsStrip />
        <Background />
      </main>
      <Footer />
    </div>
  )
}
