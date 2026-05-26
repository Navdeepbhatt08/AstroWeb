import { cn } from '../../utils/cn'

const Input = ({ label, error, className, ...props }) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-astro-brown-dark">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-3 bg-white border border-astro-orange/20 rounded-xl focus:outline-none focus:border-astro-orange text-astro-brown-dark placeholder-astro-brown/50 transition-all shadow-sm',
          error && 'border-red-500 focus:border-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

export default Input
