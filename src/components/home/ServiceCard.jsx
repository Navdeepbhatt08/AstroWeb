import { motion } from 'framer-motion'
import Card from '../common/Card'
import { MessageCircle, Phone } from 'lucide-react'

import { astrologerDetails } from '../../data/mockData';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col p-6 hover:shadow-2xl hover:shadow-astro-orange/10 transition-all duration-300 border border-astro-orange/10 bg-white/70 backdrop-blur-md">
        <div className="text-5xl mb-4 text-center select-none transform hover:scale-110 transition-transform duration-300">
          {service.icon}
        </div>
        <h3 className="text-xl font-bold text-astro-brown-dark mb-3 text-center">
          {service.title}
        </h3>
        <p className="text-astro-brown text-sm mb-6 flex-grow text-center leading-relaxed">
          {service.description}
        </p>
        
        <div className="pt-4 border-t border-astro-orange/10 mb-6">
          <div className="flex justify-between items-center px-2">
            <span className="text-xs font-semibold text-astro-brown/60 uppercase tracking-wider">Price</span>
            <span className="text-astro-orange font-bold text-base">{service.price}</span>
          </div>
          <div className="flex justify-between items-center px-2 mt-2">
            <span className="text-xs font-semibold text-astro-brown/60 uppercase tracking-wider">Duration</span>
            <span className="text-sm font-semibold text-astro-brown-dark">{service.duration}</span>
          </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <a href={`https://wa.me/${astrologerDetails.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-astro-orange to-astro-orange-dark text-white rounded-xl shadow-lg shadow-astro-orange/20 hover:shadow-astro-orange/30 transition-all duration-200 text-sm font-bold">
              <MessageCircle size={16} />
              <span>Chat</span>
            </a>
            <a href={`tel:${astrologerDetails.phone.replace(/\s+/g, '')}`} className="flex items-center justify-center space-x-2 py-3 px-4 border-2 border-astro-orange text-astro-orange rounded-xl hover:bg-astro-orange/5 transition-all duration-200 text-sm font-bold">
              <Phone size={16} />
              <span>Call</span>
            </a>
          </div>
        </Card>
    </motion.div>
  )
}

export default ServiceCard
