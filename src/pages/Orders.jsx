import { Navigate } from 'react-router-dom'
import { Package, Clock, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { formatDate, formatPrice } from '../utils/format'
import Badge from '../components/ui/Badge'
import { ORDER_STATUS } from '../constants'
import './Orders.css'

export default function Orders() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" />

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-page__title">My Orders</h1>
        <div className="orders__empty">
          <Package size={48} />
          <h3>No orders yet</h3>
          <p>When you place an order, it will appear here.</p>
        </div>
      </div>
    </div>
  )
}
