import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'
import { formatRating } from '../../utils/format'
import './Rating.css'

export default function Rating({ value, reviews, size = 14, showValue = true }) {
  return (
    <div className="rating">
      <div className="rating__stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={cn('rating__star', {
              'rating__star--filled': star <= Math.round(value),
              'rating__star--half': star - 0.5 <= value && star > value,
            })}
            fill={star <= Math.round(value) ? 'var(--warning)' : 'none'}
          />
        ))}
      </div>
      {showValue && (
        <span className="rating__value">{formatRating(value)}</span>
      )}
      {reviews !== undefined && (
        <span className="rating__count">({reviews.toLocaleString()})</span>
      )}
    </div>
  )
}
