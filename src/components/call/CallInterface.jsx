import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Phone, Video, VideoOff, MessageCircle, MoreVertical } from 'lucide-react'
import Card from '../common/Card'

const CallInterface = ({ astrologer, onEndCall }) => {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [duration, setDuration] = useState(0)
  const [balance, setBalance] = useState(500)

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(prev => prev + 1)
      setBalance(prev => Math.max(0, prev - 0.42)) // Deduct ₹25/min
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 bg-cosmic-dark z-50 flex flex-col">
      {/* Main Video Area */}
      <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-cosmic-purple/30 to-cosmic-blue/30">
        {/* Astrologer Video */}
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/20"
          >
            <img
              src={astrologer.image}
              alt={astrologer.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* User Video (Picture in Picture) */}
          <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 bg-cosmic-dark">
            <div className="w-full h-full flex items-center justify-center text-4xl">
              👤
            </div>
          </div>
        </div>

        {/* Call Info */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
          <h2 className="text-2xl font-bold">{astrologer.name}</h2>
          <p className="text-gray-400">{formatTime(duration)}</p>
          <p className="text-sm text-green-400 mt-2">Balance: ₹{balance.toFixed(2)}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 bg-cosmic-dark/90 backdrop-blur-lg">
        <div className="flex items-center justify-center space-x-4 max-w-md mx-auto">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-full ${isMuted ? 'bg-red-500' : 'bg-white/20'} transition-colors`}
          >
            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`p-4 rounded-full ${isVideoOff ? 'bg-red-500' : 'bg-white/20'} transition-colors`}
          >
            {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onEndCall}
            className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
          >
            <Phone size={24} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <MessageCircle size={24} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <MoreVertical size={24} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default CallInterface
