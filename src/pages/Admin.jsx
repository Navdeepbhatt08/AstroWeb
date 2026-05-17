import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Users, DollarSign, Phone, MessageCircle, TrendingUp, Activity, Shield, Ban } from 'lucide-react'
import Card from '../components/common/Card'

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Total Users', value: '12,543', icon: Users, change: '+12%', color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Revenue', value: '₹24.5L', icon: DollarSign, change: '+18%', color: 'from-green-500 to-emerald-500' },
    { label: 'Total Calls', value: '8,234', icon: Phone, change: '+8%', color: 'from-purple-500 to-violet-500' },
    { label: 'Total Chats', value: '15,678', icon: MessageCircle, change: '+15%', color: 'from-pink-500 to-rose-500' }
  ]

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active', joined: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'active', joined: '2024-01-14' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'pending', joined: '2024-01-13' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', status: 'active', joined: '2024-01-12' }
  ]

  const recentAstrologers = [
    { id: 1, name: 'Dr. Rajesh Kumar', status: 'verified', earnings: '₹45,000', rating: 4.9 },
    { id: 2, name: 'Priya Sharma', status: 'pending', earnings: '₹32,000', rating: 4.8 },
    { id: 3, name: 'Acharya Vijay', status: 'verified', earnings: '₹58,000', rating: 4.9 }
  ]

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
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Monitor and manage your platform</p>
          </motion.div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6">
            {['overview', 'users', 'astrologers', 'analytics'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl transition-colors ${
                  activeTab === tab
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
                        <div className="flex items-center space-x-1 text-green-500 text-sm">
                          <TrendingUp size={16} />
                          <span>{stat.change}</span>
                        </div>
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Users */}
                <Card>
                  <h2 className="text-xl font-bold mb-4">Recent Users</h2>
                  <div className="space-y-3">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold">{user.name}</div>
                            <div className="text-xs text-gray-400">{user.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            user.status === 'active' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {user.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Astrologers */}
                <Card>
                  <h2 className="text-xl font-bold mb-4">Recent Astrologers</h2>
                  <div className="space-y-3">
                    {recentAstrologers.map((astrologer) => (
                      <div key={astrologer.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-accent to-pink-500 flex items-center justify-center font-bold">
                            {astrologer.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold">{astrologer.name}</div>
                            <div className="text-xs text-gray-400">Rating: {astrologer.rating}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            astrologer.status === 'verified' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {astrologer.status}
                          </span>
                          <span className="text-sm font-semibold">{astrologer.earnings}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">User Management</h2>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Search users..."
                    className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-cosmic-light text-white"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3">User</th>
                      <th className="text-left p-3">Email</th>
                      <th className="text-left p-3">Status</th>
                      <th className="text-left p-3">Joined</th>
                      <th className="text-left p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user) => (
                      <tr key={user.id} className="border-b border-white/5">
                        <td className="p-3">{user.name}</td>
                        <td className="p-3 text-gray-400">{user.email}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            user.status === 'active' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-3 text-gray-400">{user.joined}</td>
                        <td className="p-3">
                          <div className="flex space-x-2">
                            <button className="p-2 bg-blue-500/20 hover:bg-blue-500/40 rounded-lg transition-colors">
                              <Shield size={16} />
                            </button>
                            <button className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg transition-colors">
                              <Ban size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab === 'astrologers' && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Astrologer Management</h2>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Search astrologers..."
                    className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-cosmic-light text-white"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3">Astrologer</th>
                      <th className="text-left p-3">Rating</th>
                      <th className="text-left p-3">Earnings</th>
                      <th className="text-left p-3">Status</th>
                      <th className="text-left p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAstrologers.map((astrologer) => (
                      <tr key={astrologer.id} className="border-b border-white/5">
                        <td className="p-3">{astrologer.name}</td>
                        <td className="p-3">⭐ {astrologer.rating}</td>
                        <td className="p-3 font-semibold">{astrologer.earnings}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            astrologer.status === 'verified' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {astrologer.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="flex space-x-2">
                            <button className="p-2 bg-green-500/20 hover:bg-green-500/40 rounded-lg transition-colors">
                              <Shield size={16} />
                            </button>
                            <button className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg transition-colors">
                              <Ban size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <h2 className="text-xl font-bold mb-4">Revenue Analytics</h2>
                <div className="h-64 flex items-center justify-center bg-white/5 rounded-xl">
                  <div className="text-center text-gray-400">
                    <Activity size={48} className="mx-auto mb-2" />
                    <p>Revenue chart visualization</p>
                  </div>
                </div>
              </Card>
              <Card>
                <h2 className="text-xl font-bold mb-4">User Activity</h2>
                <div className="h-64 flex items-center justify-center bg-white/5 rounded-xl">
                  <div className="text-center text-gray-400">
                    <TrendingUp size={48} className="mx-auto mb-2" />
                    <p>Activity chart visualization</p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Admin
