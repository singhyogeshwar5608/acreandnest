import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Values from './components/Values'
import Sustainability from './components/Sustainability'
import Wellness from './components/Wellness'
import WayToWalden from './components/WayToWalden'
import Contact from './components/Contact'
import Farmstay from './components/Farmstay'
import Events from './components/Events'
import Experiences from './components/Experiences'
import Dining from './components/Dining'
import Gallery from './components/Gallery'
import ServicesShowcase from './components/ServicesShowcase'
import Footer from './components/Footer'
import AdminDashboard from './components/admin/AdminDashboard'
import DashboardHome from './components/admin/DashboardHome'
import Inquiries from './components/admin/Inquiries'
import GalleryManager from './components/admin/GalleryManager'
import ServicesManager from './components/admin/ServicesManager'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfService from './components/TermsOfService'
import revealBanner from './assets/reveal.jpg'

const HomePage = () => (
  <>
    <Hero />
    <About showFullStory={false} />
    <Values />
    <Sustainability />
    <Wellness />
    <ServicesShowcase />
    <WayToWalden />
    <Contact />
    <img
      src={revealBanner}
      alt="Wildflower meadow"
      className="hidden 2xl:block w-[473px] h-[1000px] object-cover hover:scale-105 transition-transform duration-700 fixed top-0 right-[477px] -z-10"
    />
  </>
)

const AboutPage = () => <About />
const ServicesPage = () => <Experiences />
const DiningPage = () => <Dining />
const ContactPage = () => <Contact />
const GalleryPage = () => <Gallery />
const FarmstayPage = () => <Farmstay />
const EventsPage = () => <Events />
const PrivacyPage = () => <PrivacyPolicy />
const TermsPage = () => <TermsOfService />

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes - No Header/Footer */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="inquiries" element={<Inquiries />} />
          <Route path="gallery" element={<GalleryManager />} />
          <Route path="services" element={<ServicesManager />} />
        </Route>

        {/* Public Routes - With Header/Footer */}
        <Route path="/*" element={
          <div className="min-h-screen -z-20">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/dining" element={<DiningPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/farmstay" element={<FarmstayPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App
