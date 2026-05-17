import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Card from '../common/Card'

const ReviewCard = ({ review, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="h-full">
        <div className="flex items-center space-x-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-500'}
              size={16}
            />
          ))}
        </div>
        <p className="text-gray-300 mb-4 italic">"{review.comment}"</p>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue flex items-center justify-center font-bold">
            {review.userName.charAt(0)}
          </div>
          <div>
            <div className="font-semibold">{review.userName}</div>
            <div className="text-sm text-gray-400">{review.date}</div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export default ReviewCard
