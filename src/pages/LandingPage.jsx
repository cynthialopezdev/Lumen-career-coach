import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import ProblemGrid from '../components/ProblemGrid.jsx'
import Solution from '../components/Solution.jsx'
import Features from '../components/Features.jsx'
import CallbackCalculator from '../components/CallbackCalculator.jsx'
import SocialProof from '../components/SocialProof.jsx'
import Pricing from '../components/Pricing.jsx'
import PrivacyCompat from '../components/PrivacyCompat.jsx'
import DemoVideo from '../components/DemoVideo.jsx'
import FinalCTA from '../components/FinalCTA.jsx'
import Footer from '../components/Footer.jsx'

export default function LandingPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ProblemGrid />
        <Solution />
        <Features />
        <CallbackCalculator />
        <SocialProof />
        <Pricing />
        <PrivacyCompat />
        <DemoVideo />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
