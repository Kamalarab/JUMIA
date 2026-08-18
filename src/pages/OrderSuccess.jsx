import { Link } from 'react-router-dom'
import { CheckCircle, Package, ChevronRight } from 'lucide-react'
import Button from '../components/ui/Button'
import './OrderSuccess.css'

export default function OrderSuccess() {
  const orderNumber = 'TECH' + Date.now().toString(36).toUpperCase()

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="order-success">
          <div className="order-success__icon">
            <CheckCircle size={48} />
          </div>
          <h1 className="order-success__title">Order Confirmed!</h1>
          <p className="order-success__order-num">Order #{orderNumber}</p>
          <p className="order-success__desc">
            Thank you for your purchase! We'll send you a confirmation email with your order details and tracking information.
          </p>
          <div className="order-success__details">
            <div className="order-success__detail">
              <Package size={20} />
              <div>
                <strong>Estimated Delivery</strong>
                <span>3-5 business days</span>
              </div>
            </div>
          </div>
          <div className="order-success__actions">
            <Link to="/orders">
              <Button variant="outline">View Orders</Button>
            </Link>
            <Link to="/">
              <Button>Continue Shopping <ChevronRight size={18} /></Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
