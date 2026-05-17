import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { astrologerDetails } from '../data/mockData'
import { Phone, Mail, MapPin, Send, MessageCircle, Youtube, Instagram, Facebook, Twitter } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold mb-4 gradient-text">Contact Me</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Get in touch for consultations, queries, or just to say hello
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                    <div className="p-3 bg-cosmic-purple/20 rounded-lg">
                      <Phone className="text-cosmic-light" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Phone</div>
                      <div className="font-semibold">{astrologerDetails.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                    <div className="p-3 bg-cosmic-blue/20 rounded-lg">
                      <Mail className="text-cosmic-light" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Email</div>
                      <div className="font-semibold">{astrologerDetails.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                    <div className="p-3 bg-cosmic-accent/20 rounded-lg">
                      <MapPin className="text-cosmic-accent" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Location</div>
                      <div className="font-semibold">{astrologerDetails.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-green-500/10 rounded-lg">
                    <div className="p-3 bg-green-500/20 rounded-lg">
                      <MessageCircle className="text-green-500" size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">WhatsApp</div>
                      <div className="font-semibold">{astrologerDetails.whatsapp}</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h2 className="text-2xl font-bold mb-6">Follow Me</h2>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={astrologerDetails.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Youtube className="text-red-500" size={24} />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={astrologerDetails.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Instagram className="text-pink-500" size={24} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={astrologerDetails.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Facebook className="text-blue-500" size={24} />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={astrologerDetails.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Twitter className="text-sky-500" size={24} />
                    <span>Twitter</span>
                  </a>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-cosmic-purple/20 to-cosmic-blue/20">
                <h2 className="text-xl font-bold mb-4">Quick Consultation</h2>
                <p className="text-gray-300 mb-4">
                  Need immediate guidance? Start a consultation right now!
                </p>
                <div className="text-3xl font-bold gradient-text mb-4">
                  ₹{astrologerDetails.pricePerMinute}/min
                </div>
                <Button className="w-full">
                  Start Consultation
                </Button>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card>
                <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    label="Your Name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    required
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white resize-none"
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send size={20} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Contact
