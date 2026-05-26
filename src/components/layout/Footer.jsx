import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { astrologerDetails } from '../../data/mockData'

const Footer = () => {
  return (
    <footer className="bg-astro-cream border-t border-astro-orange/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">✨</span>
              <span className="text-2xl font-bold gradient-text">{astrologerDetails.name}</span>
            </div>
            <p className="text-astro-brown">
              {astrologerDetails.title}. Providing personalized guidance and spiritual insights.
            </p>
            <div className="flex space-x-4">
              <a href={astrologerDetails.social.youtube} target="_blank" rel="noopener noreferrer" className="text-astro-brown hover:text-astro-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href={astrologerDetails.social.twitter} target="_blank" rel="noopener noreferrer" className="text-astro-brown hover:text-astro-orange transition-colors">
                <Twitter size={20} />
              </a>
              <a href={astrologerDetails.social.instagram} target="_blank" rel="noopener noreferrer" className="text-astro-brown hover:text-astro-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href={astrologerDetails.social.facebook} target="_blank" rel="noopener noreferrer" className="text-astro-brown hover:text-astro-orange transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-astro-brown-dark">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-astro-brown hover:text-astro-orange transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-astro-brown hover:text-astro-orange transition-colors">About</Link></li>
              <li><Link to="/horoscope" className="text-astro-brown hover:text-astro-orange transition-colors">Daily Horoscope</Link></li>
              <li><Link to="/services" className="text-astro-brown hover:text-astro-orange transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-astro-brown hover:text-astro-orange transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-astro-brown-dark">Services</h3>
            <ul className="space-y-2">
              {astrologerDetails.expertise.map((exp) => (
                <li key={exp}><span className="text-astro-brown">{exp}</span></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-astro-brown-dark">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-astro-brown">
                <Phone size={18} />
                <span>{astrologerDetails.phone}</span>
              </li>
              <li className="flex items-center space-x-2 text-astro-brown">
                <Mail size={18} />
                <span>{astrologerDetails.email}</span>
              </li>
              <li className="flex items-center space-x-2 text-astro-brown">
                <MapPin size={18} />
                <span>{astrologerDetails.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-astro-orange/10 mt-8 pt-8 text-center text-astro-brown">
          <p>&copy; 2024 {astrologerDetails.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
