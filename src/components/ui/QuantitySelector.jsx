import { Minus, Plus } from 'lucide-react'
import { cn } from '../../utils/cn'
import './QuantitySelector.css'

export default function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md' }) {
  return (
    <div className={cn('qty-selector', `qty-selector--${size}`)}>
      <button
        className="qty-selector__btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={size === 'sm' ? 14 : 16} />
      </button>
      <span className="qty-selector__value">{value}</span>
      <button
        className="qty-selector__btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={size === 'sm' ? 14 : 16} />
      </button>
    </div>
  )
}
