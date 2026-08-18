import { cn } from '../../utils/cn'
import './Badge.css'

export default function Badge({ children, variant = 'primary', size = 'sm', className }) {
  return (
    <span className={cn('badge', `badge--${variant}`, `badge--${size}`, className)}>
      {children}
    </span>
  )
}
