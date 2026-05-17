import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AstrologerCard from '../components/astrologer/AstrologerCard'
import { mockAstrologers } from '../data/mockData'
import { Search, Filter, SlidersHorizontal } from 'lucide-react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'

const Astrologers = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedExpertise, setSelectedExpertise] = useState('All')
  const [selectedLanguage, setSelectedLanguage] = useState('All')
  const [priceRange, setPriceRange] = useState('All')

  const expertises = ['All', 'Vedic Astrology', 'Tarot Reading', 'Numerology', 'Palmistry', 'Vastu Shastra']
  const languages = ['All', 'Hindi', 'English', 'Punjabi', 'Marathi', 'Sanskrit']
  const priceRanges = ['All', '0-20', '20-30', '30+']

  const filteredAstrologers = mockAstrologers.filter(astrologer => {
    const matchesSearch = astrologer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         astrologer.expertise.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesExpertise = selectedExpertise === 'All' || astrologer.expertise.includes(selectedExpertise)
    const matchesLanguage = selectedLanguage === 'All' || astrologer.languages.includes(selectedLanguage)
    
    let matchesPrice = true
    if (priceRange === '0-20') matchesPrice = astrologer.pricePerMinute <= 20
    else if (priceRange === '20-30') matchesPrice = astrologer.pricePerMinute > 20 && astrologer.pricePerMinute <= 30
    else if (priceRange === '30+') matchesPrice = astrologer.pricePerMinute > 30

    return matchesSearch && matchesExpertise && matchesLanguage && matchesPrice
  })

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
            <h1 className="text-4xl font-bold mb-4">Find Your Astrologer</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Connect with expert astrologers for personalized guidance
            </p>
          </motion.div>

          {/* Search and Filters */}
          <div className="glass-card p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search astrologers by name or expertise..."
                  className="pl-10"
                />
              </div>
              
              <div className="flex flex-wrap gap-4">
                <select
                  value={selectedExpertise}
                  onChange={(e) => setSelectedExpertise(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white"
                >
                  {expertises.map(exp => (
                    <option key={exp} value={exp}>{exp}</option>
                  ))}
                </select>

                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white"
                >
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>

                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white"
                >
                  {priceRanges.map(range => (
                    <option key={range} value={range}>Price: {range}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-4 text-gray-400">
            Showing {filteredAstrologers.length} astrologers
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAstrologers.map((astrologer, index) => (
              <motion.div
                key={astrologer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AstrologerCard astrologer={astrologer} />
              </motion.div>
            ))}
          </div>

          {filteredAstrologers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No astrologers found matching your criteria</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedExpertise('All')
                  setSelectedLanguage('All')
                  setPriceRange('All')
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Astrologers
