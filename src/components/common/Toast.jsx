import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, AlertCircle, Info } from 'lucide-react'
import { createPortal } from 'react-dom'

const Toast = ({ message, type = 'success', onClose }) => {
  const icons = {
    success: <Check className="text-green-500" size={20} />,
    error: <X className="text-red-500" size={20} />,
    warning: <AlertCircle className="text-yellow-500" size={20} />,
    info: <Info className="text-blue-500" size={20} />
  }

  const colors = {
    success: 'border-green-500/50',
    error: 'border-red-500/50',
    warning: 'border-yellow-500/50',
    info: 'border-blue-500/50'
  }

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className={`fixed top-4 right-4 z-50 glass-card border ${colors[type]} p-4 flex items-center space-x-3 min-w-80`}
      >
        {icons[type]}
        <span className="text-astro-brown-dark">{message}</span>
        <button onClick={onClose} className="ml-auto text-astro-brown hover:text-astro-orange">
          <X size={16} />
        </button>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}

export default Toast
