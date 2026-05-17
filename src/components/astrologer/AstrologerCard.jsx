import { motion } from 'framer-motion'
import { Star, Phone, MessageCircle, Heart, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../common/Card'
import { formatPrice } from '../../utils/helpers'

const AstrologerCard = ({ astrologer }) => {
  return (
    <Card hover className="overflow-hidden">
      <div className="relative">
        <img
          src={astrologer.image}
          alt={astrologer.name}
          className="w-full h-48 object-cover"
        />
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
          astrologer.isOnline ? 'bg-green-500' : 'bg-gray-500'
        }`}>
          {astrologer.isOnline ? 'Online' : 'Offline'}
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-lg font-semibold">{astrologer.name}</h3>
          <p className="text-sm text-gray-400">{astrologer.expertise.join(', ')}</p>
        </div>
        
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <Star className="text-yellow-500 fill-yellow-500" size={16} />
            <span className="font-semibold">{astrologer.rating}</span>
            <span className="text-gray-400">({astrologer.reviews})</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-400">
            <Clock size={16} />
            <span>{astrologer.experience} yrs</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {astrologer.languages.map((lang) => (
            <span key={lang} className="text-xs px-2 py-1 bg-white/10 rounded-full">
              {lang}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="text-lg font-bold gradient-text">
            {formatPrice(astrologer.pricePerMinute)}
          </div>
          <div className="flex space-x-2">
            <Link
              to={`/astrologers/${astrologer.id}`}
              className="p-2 bg-cosmic-purple/20 hover:bg-cosmic-purple/40 rounded-lg transition-colors"
            >
              <Phone size={18} />
            </Link>
            <Link
              to={`/chat/${astrologer.id}`}
              className="p-2 bg-cosmic-blue/20 hover:bg-cosmic-blue/40 rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
            </Link>
            <button className="p-2 bg-cosmic-accent/20 hover:bg-cosmic-accent/40 rounded-lg transition-colors">
              <Heart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default AstrologerCard
