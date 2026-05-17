import { motion } from 'framer-motion'
import Card from '../common/Card'

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card hover className="text-center h-full">
        <div className="text-5xl mb-4">{service.icon}</div>
        <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
        <p className="text-gray-400">{service.description}</p>
      </Card>
    </motion.div>
  )
}

export default ServiceCard
