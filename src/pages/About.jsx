import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { astrologerDetails } from '../data/mockData'
import { Award, Calendar, MapPin, Phone, Mail, Star, BookOpen, Heart, Briefcase, GraduationCap } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { Link } from 'react-router-dom'

const About = () => {
  const milestones = [
    { year: '2009', title: 'Started Journey', description: 'Began studying Vedic Astrology' },
    { year: '2014', title: 'First Certification', description: 'Completed Jyotish Visharad' },
    { year: '2018', title: 'Ph.D. in Astrology', description: 'Earned doctorate in Vedic Astrology' },
    { year: '2021', title: '1000+ Clients', description: 'Helped over 1000 clients transform their lives' }
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold mb-4 gradient-text">About {astrologerDetails.name}</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {astrologerDetails.title}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="glass-card p-6">
                <img
                  src={astrologerDetails.image}
                  alt={astrologerDetails.name}
                  className="w-full h-96 object-cover rounded-2xl mb-6"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.experience}+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.reviews}+</div>
                    <div className="text-sm text-gray-600">Happy Clients</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.rating}</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.expertise.length}</div>
                    <div className="text-sm text-gray-600">Expertise Areas</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card>
                <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                  <Heart className="text-cosmic-accent" size={24} />
                  <span>My Journey</span>
                </h2>
                <p className="text-astro-brown leading-relaxed">
                  {astrologerDetails.about}
                </p>
                <p className="text-astro-brown font-semibold bg-astro-orange/20 p-2 rounded mb-2">
                  Performed Vedic pooja and astrology services for 5 years in abroad.
                </p>
                <p className="text-astro-brown font-semibold bg-astro-orange/20 p-2 rounded">
                  Studied Shukla-yajurveda From South India.
                </p>
              </Card>

              <Card>
                <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                  <GraduationCap className="text-cosmic-light" size={24} />
                  <span>Qualifications</span>
                </h2>
                <p className="text-gray-800">{astrologerDetails.qualifications}</p>
              </Card>

              <Card>
                <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                  <BookOpen className="text-cosmic-light" size={24} />
                  <span>Expertise</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {astrologerDetails.expertise.map((exp) => (
                    <div key={exp} className="flex items-center space-x-2 p-3 bg-white/5 rounded-lg">
                      <Star className="text-yellow-500" size={16} />
                      <span>{exp}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                  <Calendar className="text-cosmic-light" size={24} />
                  <span>Availability</span>
                </h2>
                <p className="text-gray-800">{astrologerDetails.availability}</p>
              </Card>

              <Link to="/contact">
                <Button size="lg" className="w-full">
                  Get In Touch
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Timeline/Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">My Journey</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-2">{milestone.year}</div>
                    <h3 className="text-lg font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-gray-400 text-sm">{milestone.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-gradient-to-br from-cosmic-purple/20 to-cosmic-blue/20">
              <h2 className="text-3xl font-bold mb-8 text-center">Get In Touch</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                    <Phone className="text-cosmic-light" size={32} />
                  </div>
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-gray-400">{astrologerDetails.phone}</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                    <Mail className="text-cosmic-light" size={32} />
                  </div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-gray-400">{astrologerDetails.email}</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin className="text-cosmic-light" size={32} />
                  </div>
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-gray-400">{astrologerDetails.location}</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                    <Star className="text-cosmic-light" size={32} />
                  </div>
                  <h3 className="font-semibold mb-2">Rating</h3>
                  <p className="text-gray-400">{astrologerDetails.rating}/5</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default About
