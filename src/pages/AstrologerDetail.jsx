import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { mockAstrologers, mockReviews } from '../data/mockData'
import { Star, Phone, MessageCircle, Heart, Calendar, Clock, Award, Languages, IndianRupee } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import ChatWindow from '../components/chat/ChatWindow'
import CallInterface from '../components/call/CallInterface'
import { formatPrice } from '../utils/helpers'

const AstrologerDetail = () => {
  const { id } = useParams()
  const astrologer = mockAstrologers.find(a => a.id === parseInt(id))
  const [showChat, setShowChat] = useState(false)
  const [showCall, setShowCall] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!astrologer) {
    return <div>Astrologer not found</div>
  }

  const astrologerReviews = mockReviews.filter(r => r.astrologerId === astrologer.id)

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {showChat && <ChatWindow astrologer={astrologer} onClose={() => setShowChat(false)} />}
      {showCall && <CallInterface astrologer={astrologer} onEndCall={() => setShowCall(false)} />}
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="relative">
                <img
                  src={astrologer.image}
                  alt={astrologer.name}
                  className="w-48 h-48 rounded-2xl object-cover"
                />
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
                  astrologer.isOnline ? 'bg-green-500' : 'bg-gray-500'
                }`}>
                  {astrologer.isOnline ? 'Online' : 'Offline'}
                </div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{astrologer.name}</h1>
                <p className="text-gray-400 mb-4">{astrologer.expertise.join(', ')}</p>
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Star className="text-yellow-500 fill-yellow-500" size={20} />
                    <span className="font-semibold">{astrologer.rating}</span>
                    <span className="text-gray-400">({astrologer.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Clock size={20} />
                    <span>{astrologer.experience} years experience</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {astrologer.languages.map((lang) => (
                    <span key={lang} className="text-sm px-3 py-1 bg-white/10 rounded-full">
                      {lang}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-3xl font-bold gradient-text">
                    {formatPrice(astrologer.pricePerMinute)}
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={() => setShowCall(true)}>
                      <Phone size={20} className="mr-2" />
                      Call Now
                    </Button>
                    <Button variant="secondary" onClick={() => setShowChat(true)}>
                      <MessageCircle size={20} className="mr-2" />
                      Chat
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={isFavorite ? 'border-red-500 text-red-500' : ''}
                    >
                      <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">About</h2>
                <p className="text-gray-300">{astrologer.description}</p>
              </Card>

              {/* Expertise */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">Expertise</h2>
                <div className="grid grid-cols-2 gap-4">
                  {astrologer.expertise.map((exp) => (
                    <div key={exp} className="flex items-center space-x-2">
                      <Award className="text-cosmic-light" size={20} />
                      <span>{exp}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Availability */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">Availability</h2>
                <div className="flex items-center space-x-2 text-gray-300">
                  <Calendar size={20} />
                  <span>{astrologer.availability}</span>
                </div>
              </Card>

              {/* Reviews */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">Reviews</h2>
                <div className="space-y-4">
                  {astrologerReviews.map((review) => (
                    <div key={review.id} className="border-b border-white/10 pb-4 last:border-0">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-500'}
                            size={16}
                          />
                        ))}
                      </div>
                      <p className="text-gray-300 mb-2">"{review.comment}"</p>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center font-bold text-sm">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{review.userName}</div>
                          <div className="text-xs text-gray-400">{review.date}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card>
                <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Consultations</span>
                    <span className="font-semibold">{astrologer.reviews * 10}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rating</span>
                    <span className="font-semibold">{astrologer.rating}/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Experience</span>
                    <span className="font-semibold">{astrologer.experience} years</span>
                  </div>
                </div>
              </Card>

              {/* Similar Astrologers */}
              <Card>
                <h3 className="text-lg font-semibold mb-4">Similar Astrologers</h3>
                <div className="space-y-4">
                  {mockAstrologers
                    .filter(a => a.id !== astrologer.id)
                    .slice(0, 3)
                    .map((similar) => (
                      <div key={similar.id} className="flex items-center space-x-3">
                        <img
                          src={similar.image}
                          alt={similar.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-sm">{similar.name}</div>
                          <div className="text-xs text-gray-400">{similar.expertise[0]}</div>
                        </div>
                        <div className="text-sm font-semibold">{formatPrice(similar.pricePerMinute)}</div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AstrologerDetail
