import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Button = ({ children, variant = 'primary', size = 'md', className, ...props }) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 transform hover:scale-105'

  const variants = {
    primary: 'bg-gradient-to-r from-astro-orange to-astro-orange-dark hover:from-astro-orange-dark hover:to-astro-orange text-white',
    secondary: 'bg-astro-orange/10 border border-astro-orange/30 hover:bg-astro-orange/20 text-astro-orange',
    outline: 'border-2 border-astro-orange text-astro-orange hover:bg-astro-orange hover:text-white',
    ghost: 'hover:bg-astro-orange/10 text-astro-brown-dark',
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
