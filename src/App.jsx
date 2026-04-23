import { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import WhyChooseFamox from './components/WhyChooseFamox'
import HowItWorks from './components/HowItWorks'
import ServiceAreas from './components/ServiceAreas'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import QuickOrderForm from './components/QuickOrderForm'

function App() {
  const [language, setLanguage] = useState('fr')
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false)

  const openOrderForm = () => {
    setIsOrderFormOpen(true)
  }

  const closeOrderForm = () => {
    setIsOrderFormOpen(false)
  }

  return (
    <div className="min-h-screen bg-famox-mist text-famox-navy">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOrderClick={openOrderForm}
      />

      <main>
        <HeroSection language={language} onOrderClick={openOrderForm} />
        <TrustBar language={language} />
        <Services language={language} onOrderClick={openOrderForm} />
        <WhyChooseFamox language={language} />
        <HowItWorks language={language} />
        <ServiceAreas language={language} />
        <Pricing language={language} onOrderClick={openOrderForm} />
        <Testimonials language={language} />
      </main>

      <Footer language={language} />
      <FloatingWhatsApp language={language} />
      <QuickOrderForm
        language={language}
        isOpen={isOrderFormOpen}
        onClose={closeOrderForm}
      />
    </div>
  )
}

export default App
