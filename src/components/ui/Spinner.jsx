import { cn } from '../../utils/cn'

export default function Spinner({ size = 24, className }) {
  return (
    <div
      className={cn('spinner', className)}
      style={{
        width: size,
        height: size,
        border: '3px solid var(--border)',
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }}
      role="status"
      aria-label="Loading"
    />
  )
}
