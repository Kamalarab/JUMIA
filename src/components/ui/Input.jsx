import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import './Input.css'

const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  rightIcon: RightIcon,
  onRightIconClick,
  className,
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`

  return (
    <div className="input-wrapper">
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <div className={cn('input-container', {
        'input-container--error': error,
        'input-container--icon': Icon,
        'input-container--right-icon': RightIcon,
      })}>
        {Icon && <Icon className="input-icon" size={18} />}
        <input
          ref={ref}
          id={inputId}
          className={cn('input-field', className)}
          {...props}
        />
        {RightIcon && (
          <button
            type="button"
            className="input-right-icon"
            onClick={onRightIconClick}
            tabIndex={-1}
          >
            <RightIcon size={18} />
          </button>
        )}
      </div>
      {error && <span className="input-error">{error}</span>}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
