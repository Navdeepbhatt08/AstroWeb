import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HoroscopeCard from '../components/horoscope/HoroscopeCard'
import { mockHoroscopes } from '../data/mockData'
import { Calendar, TrendingUp, Heart, Star } from 'lucide-react'
import Card from '../components/common/Card'

const Horoscope = () => {
  const [selectedSign, setSelectedSign] = useState(null)
  const [period, setPeriod] = useState('daily')

  const horoscope = selectedSign ? mockHoroscopes[selectedSign] : null

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">Daily Horoscope</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover what the stars have in store for you today
            </p>
          </motion.div>

          {!selectedSign ? (
            <>
              {/* Zodiac Grid */}
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
                {Object.entries(mockHoroscopes).map(([key, horoscope]) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Object.keys(mockHoroscopes).indexOf(key) * 0.05 }}
                  >
                    <HoroscopeCard horoscope={horoscope} />
                  </motion.div>
                ))}
              </div>

              {/* Featured Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-cosmic-purple/20 to-cosmic-blue/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <Calendar className="text-cosmic-light" size={24} />
                    <h3 className="text-lg font-bold">Weekly Forecast</h3>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Get detailed insights for the entire week ahead
                  </p>
                  <button className="text-cosmic-light hover:underline">
                    Read More →
                  </button>
                </Card>

                <Card className="bg-gradient-to-br from-cosmic-accent/20 to-pink-500/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <Heart className="text-cosmic-accent" size={24} />
                    <h3 className="text-lg font-bold">Love Compatibility</h3>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Check your compatibility with your partner
                  </p>
                  <button className="text-cosmic-accent hover:underline">
                    Check Now →
                  </button>
                </Card>

                <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="text-green-500" size={24} />
                    <h3 className="text-lg font-bold">Career Horoscope</h3>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Discover your career prospects and opportunities
                  </p>
                  <button className="text-green-500 hover:underline">
                    Explore →
                  </button>
                </Card>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <button
                onClick={() => setSelectedSign(null)}
                className="mb-6 text-cosmic-light hover:underline flex items-center space-x-2"
              >
                ← Back to all signs
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="bg-gradient-to-br from-cosmic-purple/20 to-cosmic-blue/20">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-6xl">{horoscope.icon}</div>
                      <div>
                        <h2 className="text-3xl font-bold">{horoscope.sign}</h2>
                        <p className="text-gray-400">{horoscope.date}</p>
                      </div>
                    </div>

                    <div className="flex space-x-2 mb-6">
                      {['daily', 'weekly', 'monthly'].map((p) => (
                        <button
                          key={p}
                          onClick={() => setPeriod(p)}
                          className={`px-4 py-2 rounded-xl transition-colors ${
                            period === p
                              ? 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue'
                              : 'bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Today's Horoscope</h3>
                        <p className="text-gray-300 leading-relaxed">{horoscope.daily}</p>
                      </div>

                      {period === 'weekly' && (
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Weekly Forecast</h3>
                          <p className="text-gray-300 leading-relaxed">{horoscope.weekly}</p>
                        </div>
                      )}
                    </div>
                  </Card>

                  {/* Lucky Elements */}
                  <Card>
                    <h3 className="text-xl font-bold mb-4">Lucky Elements</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-white/5 rounded-xl">
                        <div className="text-3xl font-bold gradient-text mb-2">{horoscope.luckyNumber}</div>
                        <div className="text-sm text-gray-400">Lucky Number</div>
                      </div>
                      <div className="text-center p-4 bg-white/5 rounded-xl">
                        <div className="text-2xl font-bold mb-2" style={{ color: horoscope.luckyColor }}>
                          {horoscope.luckyColor}
                        </div>
                        <div className="text-sm text-gray-400">Lucky Color</div>
                      </div>
                      <div className="text-center p-4 bg-white/5 rounded-xl">
                        <div className="text-2xl mb-2">{horoscope.icon}</div>
                        <div className="text-sm text-gray-400">Zodiac Sign</div>
                      </div>
                      <div className="text-center p-4 bg-white/5 rounded-xl">
                        <div className="text-xl font-bold mb-2">{horoscope.element}</div>
                        <div className="text-sm text-gray-400">Element</div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <Card>
                    <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full p-3 glass-card hover:bg-white/10 transition-colors text-left flex items-center space-x-3">
                        <Star className="text-yellow-500" size={20} />
                        <span>Consult an Astrologer</span>
                      </button>
                      <button className="w-full p-3 glass-card hover:bg-white/10 transition-colors text-left flex items-center space-x-3">
                        <Heart className="text-pink-500" size={20} />
                        <span>Love Compatibility</span>
                      </button>
                      <button className="w-full p-3 glass-card hover:bg-white/10 transition-colors text-left flex items-center space-x-3">
                        <Calendar className="text-blue-500" size={20} />
                        <span>Kundli Matching</span>
                      </button>
                    </div>
                  </Card>

                  <Card>
                    <h3 className="text-lg font-bold mb-4">About {horoscope.sign}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {horoscope.sign} is known for its {horoscope.element.toLowerCase()} nature. 
                      People born under this sign are often characterized by their passion and determination.
                    </p>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Horoscope
