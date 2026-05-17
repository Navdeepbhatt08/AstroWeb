import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Card from '../common/Card'

const HoroscopeCard = ({ horoscope }) => {
  return (
    <Link to={`/horoscope/${horoscope.sign.toLowerCase()}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Card hover className="text-center cursor-pointer">
          <div className="text-5xl mb-2">{horoscope.icon}</div>
          <h3 className="text-lg font-semibold">{horoscope.sign}</h3>
          <p className="text-sm text-gray-400">{horoscope.date}</p>
          <div className="mt-2 text-xs px-3 py-1 bg-white/10 rounded-full inline-block">
            {horoscope.element}
          </div>
        </Card>
      </motion.div>
    </Link>
  )
}

export default HoroscopeCard
