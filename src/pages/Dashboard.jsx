import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Wallet as WalletIcon, Calendar, Heart, Phone, MessageCircle, Star, TrendingUp, Clock } from 'lucide-react'
import Card from '../components/common/Card'
import { mockAstrologers } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { useWallet } from '../context/WalletContext'

const Dashboard = () => {
  const { user } = useAuth()
  const { balance } = useWallet()
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Wallet Balance', value: `₹${balance}`, icon: WalletIcon, color: 'from-green-500 to-emerald-500' },
    { label: 'Total Consultations', value: '12', icon: Phone, color: 'from-blue-500 to-cyan-500' },
    { label: 'Favorite Astrologers', value: '5', icon: Heart, color: 'from-pink-500 to-rose-500' },
    { label: 'Upcoming Bookings', value: '2', icon: Calendar, color: 'from-purple-500 to-violet-500' }
  ]

  const recentActivity = [
    { type: 'call', astrologer: 'Dr. Rajesh Kumar', date: '2024-01-15', duration: '15 min', amount: 375 },
    { type: 'chat', astrologer: 'Priya Sharma', date: '2024-01-14', duration: '30 min', amount: 150 },
    { type: 'recharge', date: '2024-01-13', amount: 500 }
  ]

  const favoriteAstrologers = mockAstrologers.slice(0, 3)

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p className="text-gray-400">Here's what's happening with your account</p>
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
                    <TrendingUp className="text-green-500" size={20} />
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
              {/* Tabs */}
              <div className="flex space-x-4 mb-6">
                {['overview', 'bookings', 'activity'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-xl transition-colors ${activeTab === tab
                      ? 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue'
                      : 'bg-white/5 hover:bg-white/10'
                      }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <>
                  {/* Quick Actions */}
                  <Card>
                    <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Link to="/astrologers" className="p-4 glass-card hover:bg-white/10 transition-colors text-center">
                        <Phone className="mx-auto mb-2 text-cosmic-light" size={24} />
                        <div className="text-sm">Call Astrologer</div>
                      </Link>
                      <Link to="/astrologers" className="p-4 glass-card hover:bg-white/10 transition-colors text-center">
                        <MessageCircle className="mx-auto mb-2 text-cosmic-light" size={24} />
                        <div className="text-sm">Chat Now</div>
                      </Link>
                      <Link to="/wallet" className="p-4 glass-card hover:bg-white/10 transition-colors text-center">
                        <WalletIcon className="mx-auto mb-2 text-cosmic-light" size={24} />
                        <div className="text-sm">Recharge</div>
                      </Link>
                      <Link to="/horoscope" className="p-4 glass-card hover:bg-white/10 transition-colors text-center">
                        <Star className="mx-auto mb-2 text-cosmic-light" size={24} />
                        <div className="text-sm">Horoscope</div>
                      </Link>
                    </div>
                  </Card>

                  {/* Recent Activity */}
                  <Card>
                    <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                          <div className="flex items-center space-x-4">
                            <div className={`p-2 rounded-lg ${activity.type === 'call' ? 'bg-blue-500/20' :
                              activity.type === 'chat' ? 'bg-purple-500/20' :
                                'bg-green-500/20'
                              }`}>
                              {activity.type === 'call' && <Phone size={20} className="text-blue-500" />}
                              {activity.type === 'chat' && <MessageCircle size={20} className="text-purple-500" />}
                              {activity.type === 'recharge' && <WalletIcon size={20} className="text-green-500" />}
                            </div>
                            <div>
                              <div className="font-semibold">
                                {activity.type === 'recharge' ? 'Wallet Recharge' : activity.astrologer}
                              </div>
                              <div className="text-sm text-gray-400 flex items-center space-x-2">
                                <Clock size={14} />
                                <span>{activity.date}</span>
                                {activity.duration && <span>• {activity.duration}</span>}
                              </div>
                            </div>
                          </div>
                          <div className={`font-semibold ${activity.type === 'recharge' ? 'text-green-500' : 'text-red-500'
                            }`}>
                            {activity.type === 'recharge' ? '+' : '-'}₹{activity.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </>
              )}

              {activeTab === 'bookings' && (
                <Card>
                  <h2 className="text-xl font-bold mb-4">Upcoming Bookings</h2>
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div className="flex items-center space-x-4">
                          <img
                            src={mockAstrologers[i].image}
                            alt={mockAstrologers[i].name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-semibold">{mockAstrologers[i].name}</div>
                            <div className="text-sm text-gray-400">
                              {i === 1 ? 'Tomorrow, 10:00 AM' : 'Jan 20, 2024, 2:00 PM'}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-4 py-2 bg-cosmic-purple/20 hover:bg-cosmic-purple/40 rounded-lg transition-colors">
                            Reschedule
                          </button>
                          <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg transition-colors">
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'activity' && (
                <Card>
                  <h2 className="text-xl font-bold mb-4">All Activity</h2>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'call' ? 'bg-blue-500/20' :
                            activity.type === 'chat' ? 'bg-purple-500/20' :
                              'bg-green-500/20'
                            }`}>
                            {activity.type === 'call' && <Phone size={20} className="text-blue-500" />}
                            {activity.type === 'chat' && <MessageCircle size={20} className="text-purple-500" />}
                            {activity.type === 'recharge' && <Wallet size={20} className="text-green-500" />}
                          </div>
                          <div>
                            <div className="font-semibold">
                              {activity.type === 'recharge' ? 'Wallet Recharge' : activity.astrologer}
                            </div>
                            <div className="text-sm text-gray-400">{activity.date}</div>
                          </div>
                        </div>
                        <div className={`font-semibold ${activity.type === 'recharge' ? 'text-green-500' : 'text-red-500'
                          }`}>
                          {activity.type === 'recharge' ? '+' : '-'}₹{activity.amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Favorite Astrologers */}
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold">Favorite Astrologers</h2>
                  <Link to="/favorites" className="text-sm text-cosmic-light hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {favoriteAstrologers.map((astrologer) => (
                    <Link
                      key={astrologer.id}
                      to={`/astrologers/${astrologer.id}`}
                      className="flex items-center space-x-3 hover:bg-white/5 p-2 rounded-lg transition-colors"
                    >
                      <img
                        src={astrologer.image}
                        alt={astrologer.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-sm">{astrologer.name}</div>
                        <div className="text-xs text-gray-400">{astrologer.expertise[0]}</div>
                      </div>
                      <div className="flex items-center space-x-1 text-yellow-500">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs">{astrologer.rating}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              {/* Wallet Card */}
              <Card className="bg-gradient-to-br from-cosmic-purple to-cosmic-blue">
                <h2 className="text-lg font-bold mb-2">Wallet Balance</h2>
                <div className="text-4xl font-bold mb-4">₹{balance}</div>
                <Link to="/wallet">
                  <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
                    Recharge Now
                  </button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Dashboard
