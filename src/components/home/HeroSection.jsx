import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Star, Phone, MessageCircle, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import { astrologerDetails } from '../../data/mockData'

const HeroSection = () => {
  const zodiacSigns = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-astro-light via-astro-cream to-astro-orange/5" />

      {/* Floating Zodiac Signs - Blurred */}
      {zodiacSigns.map((sign, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl text-astro-orange/10 font-bold blur-sm"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            left: `${10 + (i * 8)}%`,
            top: `${20 + (i * 6)}%`,
            filter: 'blur(2px)'
          }}
        >
          {sign}
        </motion.div>
      ))}

      {/* Overlay for better text readability - More Blurred */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/10 to-white/40 pointer-events-none backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-6xl sm:text-8xl mb-4 sm:mb-6"
          >
            ✨
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
            <span className="gradient-text">{astrologerDetails.name}</span>
            <br />
            <span className="text-astro-brown-dark text-2xl sm:text-3xl md:text-5xl lg:text-6xl">{astrologerDetails.title}</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-astro-brown max-w-3xl mx-auto px-2">
            {astrologerDetails.about}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-2">
            <Link to="/about" className="w-full sm:w-auto">
              <Button size="lg" className="flex items-center justify-center space-x-2 w-full sm:w-auto text-sm sm:text-base">
                <span>View Portfolio</span>
                <ArrowRight size={16} className="sm:w-[20px]" />
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto text-sm sm:text-base ring-2 ring-astro-orange shadow-lg shadow-astro-orange/30">
                Get In Touch
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-4xl mx-auto px-2">
            {[
              { label: 'Years Experience', value: `${astrologerDetails.experience}+` },
              { label: 'Happy Clients', value: `${astrologerDetails.reviews}+` },
              { label: 'Consultations', value: '5000+' },
              { label: 'Rating', value: `${astrologerDetails.rating}/5` }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="glass-card p-3 sm:p-4"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-astro-brown text-xs sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-astro-orange/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-astro-orange/50 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection
