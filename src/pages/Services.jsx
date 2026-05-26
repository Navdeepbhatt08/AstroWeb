import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ServiceCard from '../components/home/ServiceCard'
import { astrologerDetails, astrologerServices } from '../data/mockData'
import ChatWindow from '../components/chat/ChatWindow'
import CallInterface from '../components/call/CallInterface'

const Services = () => {
  const [showChat, setShowChat] = useState(false)
  const [showCall, setShowCall] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  const handleChat = (service) => {
    setSelectedService(service)
    setShowChat(true)
  }

  const handleCall = (service) => {
    setSelectedService(service)
    setShowCall(true)
  }

  return (
    <div className="min-h-screen bg-astro-light flex flex-col justify-between">
      <Navbar />

      {/* Main Page Container */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex-grow">
        <div className="max-w-7xl mx-auto">
          
          {/* Header section (strictly at the top of the page) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <span className="text-sm font-bold text-astro-orange uppercase tracking-widest bg-astro-orange/10 px-3 py-1 rounded-full">
              Direct Consultations
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mt-4 mb-4 gradient-text">
              My Astrological Services
            </h1>
            <p className="text-astro-brown text-base sm:text-lg leading-relaxed">
              Unlock the secrets of your stars. Connect with me directly for personalized guidance and effective remedies tailored to your life's path.
            </p>
          </motion.div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {astrologerServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onChat={handleChat}
                onCall={handleCall}
              />
            ))}
          </div>

        </div>
      </main>

      {/* Modals for Chat and Call */}
      {showChat && (
        <ChatWindow 
          astrologer={astrologerDetails} 
          service={selectedService}
          onClose={() => setShowChat(false)} 
        />
      )}
      {showCall && (
        <CallInterface 
          astrologer={astrologerDetails} 
          service={selectedService}
          onEndCall={() => setShowCall(false)} 
        />
      )}

      <Footer />
    </div>
  )
}

export default Services
