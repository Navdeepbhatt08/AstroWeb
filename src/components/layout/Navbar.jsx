import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const { user, isAuthenticated, logout } = useAuth()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-full z-50 px-4">

      {/* Navbar */}
      <nav className="max-w-5xl mx-auto glass-card rounded-full shadow-md border border-white/10">
        <div className="px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 min-w-0">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-2xl sm:text-3xl flex-shrink-0"
              >
                ✨
              </motion.div>

              <span className="text-sm sm:text-lg md:text-xl font-bold gradient-text truncate">
                Pt. Dilip Semwal
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-astro-brown hover:text-astro-orange transition-all px-4 py-2 rounded-full hover:bg-astro-orange/10"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-astro-brown"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="md:hidden mt-3 max-w-5xl mx-auto bg-white/95 backdrop-blur-lg shadow-xl rounded-2xl p-4 border border-white/20"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-astro-brown hover:text-astro-orange hover:bg-astro-orange/10 transition-all px-4 py-3 rounded-xl"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

    </div>
  )
}

export default Navbar