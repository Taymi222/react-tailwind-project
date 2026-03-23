import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import ClientsSection from "./components/sections/ClientsSection"
import CommunitySection from "./components/sections/CommunitySection"
import PixelgradeSection from "./components/sections/PixelgradeSection"
import Stats from "./components/sections/Stats"
import Footer from "./components/sections/Footer"
import TestiSection from "./components/sections/TestiSection"
import Blog from "./components/sections/Blog"
import CTA from "./components/sections/CTA"


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ClientsSection />
      <CommunitySection />
      <PixelgradeSection />   
      <Stats />
      <Footer />   
      <TestiSection />
      <Blog />
      <CTA />
    
    </div>
  )
}

export default App