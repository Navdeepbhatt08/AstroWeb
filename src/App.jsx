import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { WalletProvider } from './context/WalletContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <WalletProvider>
            <AppRoutes />
          </WalletProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  )
}

export default App
