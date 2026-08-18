import { cn } from '../../utils/cn'
import './Skeleton.css'

export default function Skeleton({ width, height = 16, borderRadius = 8, className }) {
  return (
    <div
      className={cn('skeleton', className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius,
      }}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="product-card-skeleton">
      <Skeleton height={200} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Skeleton height={16} width="60%" />
        <Skeleton height={14} width="90%" />
        <Skeleton height={14} width="40%" />
        <div style={{ display: 'flex', gap: 8 }}>
          <Skeleton height={36} width={100} borderRadius={20} />
          <Skeleton height={36} width={36} borderRadius="50%" />
        </div>
      </div>
    </div>
  )
}

export function TextBlockSkeleton({ lines = 3 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} height={14} width={`${70 + Math.random() * 30}%`} />
      ))}
    </div>
  )
}
