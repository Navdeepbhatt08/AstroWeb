import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Wallet as WalletIcon, CreditCard, ArrowUpRight, ArrowDownLeft, History, CheckCircle } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import { useWallet } from '../context/WalletContext'

const Wallet = () => {
  const { balance, transactions, addFunds } = useWallet()
  const [amount, setAmount] = useState('')
  const [selectedAmount, setSelectedAmount] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [processing, setProcessing] = useState(false)

  const quickRechargeAmounts = [100, 200, 500, 1000, 2000]

  const handleRecharge = (rechargeAmount) => {
    setProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      addFunds(rechargeAmount)
      setProcessing(false)
      setShowPaymentModal(false)
      setAmount('')
      setSelectedAmount(null)
    }, 2000)
  }

  const handleQuickRecharge = (value) => {
    setSelectedAmount(value)
    setAmount(value.toString())
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md"
          >
            <Card>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">Complete Payment</h2>
                <p className="text-gray-400">Choose your payment method</p>
              </div>

              <div className="space-y-4 mb-6">
                <button
                  onClick={() => handleRecharge(selectedAmount || parseInt(amount))}
                  disabled={processing}
                  className="w-full p-4 glass-card hover:bg-white/10 transition-colors flex items-center space-x-4"
                >
                  <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
                    VISA
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">Credit/Debit Card</div>
                    <div className="text-sm text-gray-400">Visa, Mastercard, RuPay</div>
                  </div>
                </button>

                <button
                  onClick={() => handleRecharge(selectedAmount || parseInt(amount))}
                  disabled={processing}
                  className="w-full p-4 glass-card hover:bg-white/10 transition-colors flex items-center space-x-4"
                >
                  <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center">
                    <WalletIcon size={20} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">UPI</div>
                    <div className="text-sm text-gray-400">Google Pay, PhonePe, Paytm</div>
                  </div>
                </button>

                <button
                  onClick={() => handleRecharge(selectedAmount || parseInt(amount))}
                  disabled={processing}
                  className="w-full p-4 glass-card hover:bg-white/10 transition-colors flex items-center space-x-4"
                >
                  <div className="w-12 h-8 bg-green-500 rounded flex items-center justify-center text-white font-bold text-xs">
                    NET
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">Netbanking</div>
                    <div className="text-sm text-gray-400">All major banks</div>
                  </div>
                </button>
              </div>

              <div className="flex space-x-4">
                <Button
                  variant="secondary"
                  onClick={() => setShowPaymentModal(false)}
                  disabled={processing}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>

              {processing && (
                <div className="mt-4 text-center text-gray-400">
                  Processing payment...
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      )}

      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold mb-2">Wallet</h1>
            <p className="text-gray-400">Manage your wallet balance and transactions</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Balance Card */}
              <Card className="bg-gradient-to-br from-cosmic-purple to-cosmic-blue">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <WalletIcon size={32} />
                    <span className="text-lg">Current Balance</span>
                  </div>
                  <div className="text-4xl font-bold">₹{balance}</div>
                </div>
                <div className="text-sm text-gray-200">
                  Minimum balance required: ₹50
                </div>
              </Card>

              {/* Recharge Section */}
              <Card>
                <h2 className="text-xl font-bold mb-4">Recharge Wallet</h2>

                <div className="grid grid-cols-5 gap-3 mb-6">
                  {quickRechargeAmounts.map((value) => (
                    <button
                      key={value}
                      onClick={() => handleQuickRecharge(value)}
                      className={`p-3 rounded-xl transition-all ${selectedAmount === value
                        ? 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue'
                        : 'bg-white/5 hover:bg-white/10'
                        }`}
                    >
                      ₹{value}
                    </button>
                  ))}
                </div>

                <div className="mb-6">
                  <Input
                    label="Or enter custom amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount (min ₹50)"
                    min="50"
                  />
                </div>

                <Button
                  onClick={() => {
                    if (amount && parseInt(amount) >= 50) {
                      setShowPaymentModal(true)
                    }
                  }}
                  disabled={!amount || parseInt(amount) < 50}
                  className="w-full"
                >
                  <ArrowUpRight size={20} className="mr-2" />
                  Recharge ₹{amount || '0'}
                </Button>
              </Card>

              {/* Transaction History */}
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Transaction History</h2>
                  <History className="text-gray-400" size={20} />
                </div>

                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${transaction.type === 'credit' ? 'bg-green-500/20' : 'bg-red-500/20'
                          }`}>
                          {transaction.type === 'credit' ? (
                            <ArrowDownLeft size={20} className="text-green-500" />
                          ) : (
                            <ArrowUpRight size={20} className="text-red-500" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold">{transaction.description}</div>
                          <div className="text-sm text-gray-400">{transaction.date}</div>
                        </div>
                      </div>
                      <div className={`font-semibold ${transaction.type === 'credit' ? 'text-green-500' : 'text-red-500'
                        }`}>
                        {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Payment Methods */}
              <Card>
                <h2 className="text-lg font-bold mb-4">Payment Methods</h2>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                    <CreditCard size={20} className="text-cosmic-light" />
                    <div>
                      <div className="font-semibold text-sm">Credit/Debit Card</div>
                      <div className="text-xs text-gray-400">Visa, Mastercard, RuPay</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                    <WalletIcon size={20} className="text-cosmic-light" />
                    <div>
                      <div className="font-semibold text-sm">UPI</div>
                      <div className="text-xs text-gray-400">Google Pay, PhonePe</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                    <CheckCircle size={20} className="text-cosmic-light" />
                    <div>
                      <div className="font-semibold text-sm">Netbanking</div>
                      <div className="text-xs text-gray-400">All major banks</div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Info Card */}
              <Card>
                <h2 className="text-lg font-bold mb-4">Wallet Info</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Minimum recharge</span>
                    <span>₹50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Processing time</span>
                    <span>Instant</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Refund policy</span>
                    <span>7 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Validity</span>
                    <span>Lifetime</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Wallet
