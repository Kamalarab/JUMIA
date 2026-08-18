import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, ArrowLeft, Tag, Minus, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST, TAX_RATE } from '../constants'
import toast from 'react-hot-toast'
import './Cart.css'

export default function Cart() {
  const {
    items,
    subtotal,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    coupon,
  } = useCart()
  const [couponCode, setCouponCode] = useState('')

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const tax = subtotal * TAX_RATE
  const discount = coupon ? subtotal * 0.1 : 0
  const total = subtotal + shipping + tax - discount
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'TECH360') {
      applyCoupon({ code: 'TECH360', discount: 0.1 })
      toast.success('Coupon applied! 10% off')
    } else {
      toast.error('Invalid coupon code')
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart__empty">
            <ShoppingBag size={64} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/products">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart__header">
          <h1 className="cart__title">Shopping Cart ({items.length} items)</h1>
          <button className="cart__clear" onClick={() => { clearCart(); toast.success('Cart cleared') }}>
            Clear Cart
          </button>
        </div>

        {subtotal < FREE_SHIPPING_THRESHOLD && (
          <div className="cart__shipping-bar">
            <div className="cart__shipping-progress" style={{ width: `${progress}%` }} />
            <span className="cart__shipping-text">
              {FREE_SHIPPING_THRESHOLD - subtotal <= 0
                ? 'You qualify for free shipping!'
                : `Add ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping`
              }
            </span>
          </div>
        )}

        <div className="cart__layout">
          <div className="cart__items">
            {items.map(item => (
              <div key={item.id} className="cart__item">
                <Link to={`/product/${item.id}`} className="cart__item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart__item-info">
                  <Link to={`/product/${item.id}`} className="cart__item-name">{item.name}</Link>
                  <span className="cart__item-price">{formatPrice(item.price)}</span>
                </div>
                <div className="cart__item-qty">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= 99}>
                    <Plus size={14} />
                  </button>
                </div>
                <div className="cart__item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
                <button className="cart__item-remove" onClick={() => removeItem(item.id)} aria-label="Remove item">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart__summary">
            <h3 className="cart__summary-title">Order Summary</h3>

            <div className="cart__summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart__summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="cart__summary-row">
              <span>Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            {coupon && (
              <div className="cart__summary-row cart__summary-row--discount">
                <span>Discount ({coupon.code})</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            <div className="cart__summary-coupon">
              <div className="cart__coupon-input">
                <Tag size={16} />
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
              </div>
              <div className="cart__coupon-actions">
                {coupon ? (
                  <button className="cart__coupon-remove" onClick={removeCoupon}>Remove</button>
                ) : (
                  <button className="cart__coupon-apply" onClick={handleApplyCoupon}>Apply</button>
                )}
              </div>
            </div>

            <div className="cart__summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link to="/checkout">
              <Button fullWidth size="lg">Proceed to Checkout</Button>
            </Link>

            <Link to="/products" className="cart__continue">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
