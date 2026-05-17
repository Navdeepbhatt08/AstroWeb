import { createContext, useContext, useState } from 'react'

const WalletContext = createContext()

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export const WalletProvider = ({ children }) => {
  const [balance, setBalance] = useState(500)
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'credit', amount: 500, date: '2024-01-15', description: 'Welcome Bonus' }
  ])

  const addFunds = (amount) => {
    setBalance(prev => prev + amount)
    setTransactions(prev => [
      {
        id: prev.length + 1,
        type: 'credit',
        amount,
        date: new Date().toISOString().split('T')[0],
        description: 'Wallet Recharge'
      },
      ...prev
    ])
  }

  const deductFunds = (amount) => {
    setBalance(prev => prev - amount)
    setTransactions(prev => [
      {
        id: prev.length + 1,
        type: 'debit',
        amount,
        date: new Date().toISOString().split('T')[0],
        description: 'Consultation'
      },
      ...prev
    ])
  }

  const value = {
    balance,
    transactions,
    addFunds,
    deductFunds
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}
