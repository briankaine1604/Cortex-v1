import { CtaSection } from '#/components/landing-page/CTA'
import { Features } from '#/components/landing-page/features'
import { Footer } from '#/components/landing-page/footer'
import { Hero } from '#/components/landing-page/hero'
import { HowItWorks } from '#/components/landing-page/how-it-works'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <CtaSection />
      <Footer />
    </>
  )
}
