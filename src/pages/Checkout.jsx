import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { CreditCard, Truck, CheckCircle, ChevronRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { TAX_RATE, SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '../constants'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'
import './Checkout.css'

const STEPS = ['Shipping', 'Payment', 'Review']

export default function Checkout() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const tax = subtotal * TAX_RATE
  const total = subtotal + shipping + tax

  const onSubmit = () => {
    if (step < 2) {
      setStep(s => s + 1)
    } else {
      clearCart()
      navigate('/order-success')
      toast.success('Order placed successfully!')
    }
  }

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout__title">Checkout</h1>

        <div className="checkout__steps">
          {STEPS.map((s, i) => (
            <div key={s} className={`checkout__step ${i <= step ? 'checkout__step--active' : ''} ${i < step ? 'checkout__step--completed' : ''}`}>
              <div className="checkout__step-number">
                {i < step ? <CheckCircle size={18} /> : i + 1}
              </div>
              <span className="checkout__step-label">{s}</span>
            </div>
          ))}
        </div>

        <div className="checkout__layout">
          <form className="checkout__form" onSubmit={handleSubmit(onSubmit)}>
            {step === 0 && (
              <div className="checkout__section">
                <h2 className="checkout__section-title">
                  <Truck size={20} /> Shipping Information
                </h2>
                <div className="checkout__form-grid">
                  <Input label="First Name" {...register('firstName', { required: true })} error={errors.firstName && 'Required'} />
                  <Input label="Last Name" {...register('lastName', { required: true })} error={errors.lastName && 'Required'} />
                  <Input label="Email" type="email" {...register('email', { required: true })} error={errors.email && 'Required'} className="checkout__full" />
                  <Input label="Phone" type="tel" {...register('phone', { required: true })} error={errors.phone && 'Required'} className="checkout__full" />
                  <Input label="Address" {...register('address', { required: true })} error={errors.address && 'Required'} className="checkout__full" />
                  <Input label="City" {...register('city', { required: true })} error={errors.city && 'Required'} />
                  <Input label="State" {...register('state', { required: true })} error={errors.state && 'Required'} />
                  <Input label="ZIP Code" {...register('zip', { required: true })} error={errors.zip && 'Required'} />
                </div>
                <div className="checkout__form-actions">
                  <Button type="button" onClick={() => setStep(1)}>Continue to Payment <ChevronRight size={18} /></Button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="checkout__section">
                <h2 className="checkout__section-title">
                  <CreditCard size={20} /> Payment Method
                </h2>
                <div className="checkout__payment-options">
                  <label className="checkout__payment-option checkout__payment-option--selected">
                    <input type="radio" name="payment" defaultChecked />
                    <CreditCard size={20} />
                    <div>
                      <strong>Credit Card</strong>
                      <span>Visa, Mastercard, Amex</span>
                    </div>
                  </label>
                  <label className="checkout__payment-option">
                    <input type="radio" name="payment" />
                    <span>PayPal</span>
                  </label>
                </div>
                <div className="checkout__form-grid">
                  <Input label="Card Number" placeholder="4242 4242 4242 4242" {...register('cardNumber', { required: true })} error={errors.cardNumber && 'Required'} className="checkout__full" />
                  <Input label="Expiry Date" placeholder="MM/YY" {...register('expiry', { required: true })} error={errors.expiry && 'Required'} />
                  <Input label="CVC" placeholder="123" {...register('cvc', { required: true })} error={errors.cvc && 'Required'} />
                </div>
                <div className="checkout__form-actions">
                  <Button type="button" variant="outline" onClick={() => setStep(0)}>Back</Button>
                  <Button type="button" onClick={() => setStep(2)}>Review Order <ChevronRight size={18} /></Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout__section">
                <h2 className="checkout__section-title">
                  <CheckCircle size={20} /> Review Your Order
                </h2>
                {items.map(item => (
                  <div key={item.id} className="checkout__review-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p className="checkout__review-item-name">{item.name}</p>
                      <p className="checkout__review-item-qty">Qty: {item.quantity}</p>
                    </div>
                    <span className="checkout__review-item-price">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="checkout__form-actions">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit">Place Order - {formatPrice(total)}</Button>
                </div>
              </div>
            )}
          </form>

          <div className="checkout__summary">
            <h3>Order Summary</h3>
            {items.map(item => (
              <div key={item.id} className="checkout__summary-item">
                <span className="checkout__summary-item-name">{item.name} x{item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="checkout__summary-totals">
              <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
              <div><span>Tax</span><span>{formatPrice(tax)}</span></div>
              <div className="checkout__summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
