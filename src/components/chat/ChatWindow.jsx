import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Smile, MoreVertical, Phone, Video } from 'lucide-react'
import Card from '../common/Card'

const ChatWindow = ({ astrologer, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'astrologer', text: 'Hello! How can I help you today?', time: '10:30 AM' },
    { id: 2, sender: 'user', text: 'Hi, I wanted to ask about my career prospects.', time: '10:31 AM' }
  ])
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'user',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setNewMessage('')
      setIsTyping(true)

      
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          sender: 'astrologer',
          text: 'I understand your concern. Let me analyze your birth chart for career insights.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }])
      }, 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-2xl h-[600px]"
      >
        <Card className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <img
                src={astrologer.image}
                alt={astrologer.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold">{astrologer.name}</h3>
                <p className="text-sm text-green-400">Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Phone size={20} />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Video size={20} />
              </button>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] p-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue'
                    : 'bg-white/10'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{message.time}</p>
                </div>
              </motion.div>
            ))}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/10 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-white/10">
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Smile size={20} />
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl hover:opacity-90 transition-opacity"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default ChatWindow
