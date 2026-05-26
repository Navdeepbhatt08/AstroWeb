import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/home/HeroSection'
import ServiceCard from '../components/home/ServiceCard'
import ChatWindow from '../components/chat/ChatWindow'
import CallInterface from '../components/call/CallInterface'
import { astrologerDetails, mockHoroscopes, astrologerServices } from '../data/mockData'
import { ArrowRight, Star, Award, BookOpen, Users, TrendingUp, MessageCircle, Send } from 'lucide-react'
import Button from '../components/common/Button'
import { Link } from 'react-router-dom'
import Card from '../components/common/Card'

const Home = () => {
  const [showChat, setShowChat] = useState(false)
  const [showCall, setShowCall] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  const handleChat = (service) => {
    setSelectedService(service)
    setShowChat(true)
  }

  const handleCall = (service) => {
    setSelectedService(service)
    setShowCall(true)
  }

  const portfolioItems = [
    {
      id: 1,
      title: "Career Guidance Success",
      category: "Career",
      description: "Helped 500+ clients achieve their career goals through astrological guidance",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
      result: "95% Success Rate"
    },
    {
      id: 2,
      title: "Marriage Compatibility",
      category: "Relationships",
      description: "Successful kundli matching for 200+ couples with lasting marriages",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
      result: "98% Happy Couples"
    },
    {
      id: 3,
      title: "Health & Wellness",
      category: "Health",
      description: "Provided remedies and guidance for health issues to 300+ clients",
      image: "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=600&h=400&fit=crop",
      result: "90% Improvement"
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Business Owner",
      content: "Dr. Kumar's guidance transformed my business. His predictions were spot-on and the remedies really worked!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      name: "Rahul Mehta",
      role: "Software Engineer",
      content: "I was at a crossroads in my career. His guidance helped me make the right decision and I've never been happier.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      name: "Anita Patel",
      role: "Homemaker",
      content: "The marriage compatibility analysis was incredibly accurate. Highly recommend for anyone seeking guidance.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <HeroSection />

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass-card p-8">
                <img
                  src={astrologerDetails.image}
                  alt={astrologerDetails.name}
                  className="w-full h-96 object-cover rounded-2xl mb-6"
                />
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-astro-orange/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.experience}+</div>
                    <div className="text-sm text-astro-brown">Years</div>
                  </div>
                  <div className="text-center p-4 bg-astro-orange/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.reviews}+</div>
                    <div className="text-sm text-astro-brown">Clients</div>
                  </div>
                  <div className="text-center p-4 bg-astro-orange/5 rounded-xl">
                    <div className="text-3xl font-bold gradient-text">{astrologerDetails.rating}</div>
                    <div className="text-sm text-astro-brown">Rating</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 gradient-text">About Me</h2>
              <p className="text-astro-brown text-lg mb-6 leading-relaxed">
                {astrologerDetails.about}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Award className="text-astro-orange" size={24} />
                  <div>
                    <div className="font-semibold text-astro-brown-dark">Qualifications</div>
                    <div className="text-astro-brown">{astrologerDetails.qualifications}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="text-astro-orange" size={24} />
                  <div>
                    <div className="font-semibold text-astro-brown-dark">Expertise</div>
                    <div className="text-astro-brown">{astrologerDetails.expertise.join(', ')}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="text-astro-orange" size={24} />
                  <div>
                    <div className="font-semibold text-astro-brown-dark">Languages</div>
                    <div className="text-astro-brown">{astrologerDetails.languages.join(', ')}</div>
                  </div>
                </div>
              </div>
              <Link to="/about">
                <Button size="lg">
                  Learn More About Me <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio/Case Studies Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-astro-orange/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">Success Stories</h2>
            <p className="text-astro-brown max-w-2xl mx-auto">
              Real results from real consultations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="text-sm text-astro-orange mb-2 font-semibold">{item.category}</div>
                    <h3 className="text-xl font-bold text-astro-brown-dark mb-2">{item.title}</h3>
                    <p className="text-astro-brown mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-green-600">{item.result}</div>
                      <TrendingUp className="text-astro-orange" size={20} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">My Services</h2>
            <p className="text-astro-brown max-w-2xl mx-auto">
              Comprehensive astrological services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {astrologerServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/contact">
              <Button size="lg" className="gap-2">
                Book a Consultation <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-transparent to-astro-orange/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">What Clients Say</h2>
            <p className="text-astro-brown max-w-2xl mx-auto">
              Testimonials from satisfied clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                    ))}
                  </div>
                  <p className="text-astro-brown mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-astro-brown-dark">{testimonial.name}</div>
                      <div className="text-sm text-astro-brown">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-astro-orange/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">Why Choose Me?</h2>
            <p className="text-astro-brown max-w-2xl mx-auto">
              Experience authentic and accurate astrological guidance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award size={40} className="text-astro-orange" />,
                title: '20+ Years Experience',
                description: 'Proven track record with thousands of satisfied clients'
              },
              {
                icon: <Star size={40} className="text-astro-orange" />,
                title: '4.9 Star Rating',
                description: 'Consistently high ratings from happy clients'
              },
              {
                icon: <Users size={40} className="text-astro-orange" />,
                title: 'Personalized Approach',
                description: 'Tailored guidance for your unique situation'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-astro-brown-dark">{feature.title}</h3>
                <p className="text-astro-brown">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Articles Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">Latest Articles</h2>
            <p className="text-astro-brown max-w-2xl mx-auto">
              Insights and guidance on astrology and life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "How to Read Your Kundli",
                excerpt: "Learn the basics of reading your birth chart and understanding planetary positions.",
                date: "Jan 15, 2024",
                category: "Education"
              },
              {
                title: "Remedies for Saturn Transit",
                excerpt: "Effective remedies to mitigate the effects of Saturn's transit in your life.",
                date: "Jan 10, 2024",
                category: "Remedies"
              },
              {
                title: "Career Guidance Through Astrology",
                excerpt: "Discover how your birth chart can guide your career decisions and success.",
                date: "Jan 5, 2024",
                category: "Career"
              }
            ].map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="text-sm text-astro-orange mb-2 font-semibold">{article.category}</div>
                  <h3 className="text-xl font-bold mb-2 text-astro-brown-dark">{article.title}</h3>
                  <p className="text-astro-brown mb-4">{article.excerpt}</p>
                  <div className="text-sm text-astro-brown/60">{article.date}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center"
          >
            <h2 className="text-4xl font-bold mb-4 text-astro-brown-dark">Ready to Transform Your Life?</h2>
            <p className="text-astro-brown mb-8 max-w-2xl mx-auto">
              Get in touch with {astrologerDetails.name} for personalized astrological guidance
            </p>
            <Link to="/contact">
              <Button size="lg">
                Contact Me <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-500/10 to-blue-500/5 border-y border-astro-orange/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="text-6xl p-4 bg-astro-orange/10 rounded-full">
                💭
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Chat with Us</h2>
            <p className="text-astro-brown mb-8 max-w-2xl mx-auto text-base sm:text-lg">
              Have questions or need immediate guidance? Start a live chat with our team for personalized support
            </p>
            <Link to="/chat">
              <Button size="lg">
                <Send size={20} />
                <span>Start Chat Now</span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-500/10 to-green-500/5 border-y border-astro-orange/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="text-6xl p-4 bg-astro-orange/10 rounded-full">
                💬
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Chat on WhatsApp</h2>
            <p className="text-astro-brown mb-8 max-w-2xl mx-auto text-base sm:text-lg">
              Have questions? Connect with me instantly on WhatsApp for quick responses and immediate support
            </p>
            <a
              href={`https://wa.me/${astrologerDetails.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Start WhatsApp Chat</span>
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Modals for Chat and Call */}
      {showChat && (
        <ChatWindow 
          astrologer={astrologerDetails} 
          service={selectedService}
          onClose={() => setShowChat(false)} 
        />
      )}
      {showCall && (
        <CallInterface 
          astrologer={astrologerDetails} 
          service={selectedService}
          onEndCall={() => setShowCall(false)} 
        />
      )}
    </div>
  )
}

export default Home
