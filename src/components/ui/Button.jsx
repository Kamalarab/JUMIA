import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import './Button.css'

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  className,
  as: Component = 'button',
  ...props
}, ref) => {
  return (
    <Component
      ref={ref}
      className={cn('btn', `btn--${variant}`, `btn--${size}`, {
        'btn--full': fullWidth,
        'btn--loading': loading,
      }, className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="btn__spinner" />}
      <span className={cn({ 'btn__text--hidden': loading })}>{children}</span>
    </Component>
  )
})

Button.displayName = 'Button'
export default Button
