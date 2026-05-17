import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { User, Phone, Mail, Calendar, DollarSign, TrendingUp, Clock, Edit, ToggleLeft, ToggleRight, Save } from 'lucide-react'
import Card from '../components/common/Card'
import Input from '../components/common/Input'
import Button from '../components/common/Button'

const AstrologerPanel = () => {
  const [isOnline, setIsOnline] = useState(true)
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Dr. Rajesh Kumar',
    email: 'rajesh@cosmicconnect.com',
    phone: '+91 98765 43210',
    expertise: ['Vedic Astrology', 'Kundli Matching'],
    experience: 15,
    pricePerMinute: 25,
    languages: ['Hindi', 'English'],
    availability: 'Mon-Sat, 9AM-9PM',
    description: 'Expert Vedic astrologer with 15+ years of experience. Specialized in career guidance, marriage compatibility, and life predictions.'
  })

  const stats = [
    { label: 'Total Earnings', value: '₹45,000', icon: DollarSign, color: 'from-green-500 to-emerald-500' },
    { label: 'Total Calls', value: '234', icon: Phone, color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Chats', value: '567', icon: Mail, color: 'from-purple-500 to-violet-500' },
    { label: 'Rating', value: '4.9', icon: TrendingUp, color: 'from-yellow-500 to-orange-500' }
  ]

  const recentCalls = [
    { id: 1, user: 'John Doe', duration: '15 min', amount: 375, date: '2024-01-15' },
    { id: 2, user: 'Jane Smith', duration: '20 min', amount: 500, date: '2024-01-14' },
    { id: 3, user: 'Bob Johnson', duration: '10 min', amount: 250, date: '2024-01-13' }
  ]

  const handleSave = () => {
    setEditing(false)
    // Simulate API call
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold mb-2">Astrologer Panel</h1>
            <p className="text-gray-400">Manage your profile and track your earnings</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                      <stat.icon size={24} className="text-white" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Card */}
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Profile Settings</h2>
                  <button
                    onClick={() => setEditing(!editing)}
                    className="flex items-center space-x-2 text-cosmic-light hover:underline"
                  >
                    <Edit size={16} />
                    <span>{editing ? 'Cancel' : 'Edit'}</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center text-3xl">
                      👨‍⚕️
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{profile.name}</h3>
                      <p className="text-gray-400">Verified Astrologer</p>
                    </div>
                  </div>

                  {editing ? (
                    <>
                      <Input
                        label="Full Name"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      />
                      <Input
                        label="Email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      />
                      <Input
                        label="Phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Expertise (comma separated)</label>
                        <Input
                          value={profile.expertise.join(', ')}
                          onChange={(e) => setProfile({ ...profile, expertise: e.target.value.split(', ') })}
                        />
                      </div>
                      <Input
                        label="Experience (years)"
                        type="number"
                        value={profile.experience}
                        onChange={(e) => setProfile({ ...profile, experience: parseInt(e.target.value) })}
                      />
                      <Input
                        label="Price per Minute (₹)"
                        type="number"
                        value={profile.pricePerMinute}
                        onChange={(e) => setProfile({ ...profile, pricePerMinute: parseInt(e.target.value) })}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Languages (comma separated)</label>
                        <Input
                          value={profile.languages.join(', ')}
                          onChange={(e) => setProfile({ ...profile, languages: e.target.value.split(', ') })}
                        />
                      </div>
                      <Input
                        label="Availability"
                        value={profile.availability}
                        onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                        <textarea
                          value={profile.description}
                          onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:outline-none focus:border-cosmic-light text-white resize-none"
                          rows={4}
                        />
                      </div>
                      <Button onClick={handleSave} className="w-full">
                        <Save size={20} className="mr-2" />
                        Save Changes
                      </Button>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <User className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Name</div>
                          <div className="font-semibold">{profile.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Email</div>
                          <div className="font-semibold">{profile.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Phone</div>
                          <div className="font-semibold">{profile.phone}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Expertise</div>
                          <div className="font-semibold">{profile.expertise.join(', ')}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Experience</div>
                          <div className="font-semibold">{profile.experience} years</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <DollarSign className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Price</div>
                          <div className="font-semibold">₹{profile.pricePerMinute}/min</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="text-gray-400" size={20} />
                        <div>
                          <div className="text-sm text-gray-400">Availability</div>
                          <div className="font-semibold">{profile.availability}</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-2">Description</div>
                        <p className="text-gray-300">{profile.description}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Recent Calls */}
              <Card>
                <h2 className="text-xl font-bold mb-4">Recent Calls</h2>
                <div className="space-y-3">
                  {recentCalls.map((call) => (
                    <div key={call.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center font-bold">
                          {call.user.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold">{call.user}</div>
                          <div className="text-sm text-gray-400">{call.date} • {call.duration}</div>
                        </div>
                      </div>
                      <div className="font-semibold text-green-500">+₹{call.amount}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Online Status */}
              <Card>
                <h2 className="text-lg font-bold mb-4">Online Status</h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-500'}`} />
                    <span>{isOnline ? 'Online' : 'Offline'}</span>
                  </div>
                  <button
                    onClick={() => setIsOnline(!isOnline)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {isOnline ? <ToggleRight size={24} className="text-green-500" /> : <ToggleLeft size={24} className="text-gray-500" />}
                  </button>
                </div>
                <p className="text-sm text-gray-400 mt-3">
                  {isOnline ? 'You are visible to users' : 'You are currently offline'}
                </p>
              </Card>

              {/* Quick Stats */}
              <Card>
                <h2 className="text-lg font-bold mb-4">This Month</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Calls</span>
                    <span className="font-semibold">45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Chats</span>
                    <span className="font-semibold">89</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Earnings</span>
                    <span className="font-semibold text-green-500">₹12,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Hours Online</span>
                    <span className="font-semibold">120</span>
                  </div>
                </div>
              </Card>

              {/* Payout Info */}
              <Card className="bg-gradient-to-br from-cosmic-purple to-cosmic-blue">
                <h2 className="text-lg font-bold mb-2">Next Payout</h2>
                <div className="text-3xl font-bold mb-2">₹12,500</div>
                <p className="text-sm text-gray-200">Expected on Feb 1, 2024</p>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AstrologerPanel
