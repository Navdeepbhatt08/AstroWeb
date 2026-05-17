import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Card = ({ children, className, hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={cn('glass-card p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card
