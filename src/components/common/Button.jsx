import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Button = ({ children, variant = 'primary', size = 'md', className, ...props }) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 transform hover:scale-105'
  
  const variants = {
    primary: 'bg-gradient-to-r from-cosmic-purple to-cosmic-blue hover:from-cosmic-light hover:to-cosmic-accent text-white',
    secondary: 'bg-white/10 border border-white/20 hover:bg-white/20 text-white',
    outline: 'border-2 border-cosmic-purple text-cosmic-purple hover:bg-cosmic-purple hover:text-white',
    ghost: 'hover:bg-white/10 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white'
  }
  
  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6',
    lg: 'py-4 px-8 text-lg'
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button
