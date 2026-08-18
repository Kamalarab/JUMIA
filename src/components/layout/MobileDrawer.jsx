import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Laptop, Smartphone, Gamepad2, Tv, Watch, Headphones, Wifi, PocketKnife as Kitchen, Camera, Cpu, User, Heart, ShoppingBag, LogOut } from 'lucide-react'
import { categories } from '../../data/categories'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { cn } from '../../utils/cn'
import './MobileDrawer.css'

const categoryIcons = {
  phones: Smartphone, laptops: Laptop, gaming: Gamepad2, tvs: Tv,
  'smart-watches': Watch, audio: Headphones, networking: Wifi,
  accessories: Kitchen, 'smart-home': Cpu, cameras: Camera,
}

export default function MobileDrawer({ isOpen, onClose }) {
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <div className={cn('mobile-drawer', { 'mobile-drawer--open': isOpen })}>
      <div className="mobile-drawer__overlay" onClick={onClose} />
      <div className="mobile-drawer__content" role="dialog" aria-label="Navigation menu">
        <div className="mobile-drawer__header">
          <span className="mobile-drawer__logo">Tech360</span>
          <button className="mobile-drawer__close" onClick={onClose} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        {isAuthenticated && (
          <div className="mobile-drawer__user">
            <div className="mobile-drawer__user-avatar">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <p className="mobile-drawer__user-name">{user?.name}</p>
              <p className="mobile-drawer__user-email">{user?.email}</p>
            </div>
          </div>
        )}

        <nav className="mobile-drawer__nav">
          <Link to="/" className="mobile-drawer__link" onClick={onClose}>
            <ShoppingBag size={18} /> Home
          </Link>
          <Link to="/cart" className="mobile-drawer__link" onClick={onClose}>
            <ShoppingBag size={18} /> Cart ({itemCount})
          </Link>
          <Link to="/wishlist" className="mobile-drawer__link" onClick={onClose}>
            <Heart size={18} /> Wishlist
          </Link>
          {isAuthenticated ? (
            <Link to="/profile" className="mobile-drawer__link" onClick={onClose}>
              <User size={18} /> Profile
            </Link>
          ) : (
            <Link to="/login" className="mobile-drawer__link" onClick={onClose}>
              <User size={18} /> Sign In
            </Link>
          )}
        </nav>

        <div className="mobile-drawer__section">
          <h4 className="mobile-drawer__section-title">Categories</h4>
          {categories.map(cat => {
            const Icon = categoryIcons[cat.id]
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="mobile-drawer__cat-link"
                onClick={onClose}
              >
                {Icon && <Icon size={18} />}
                <span>{cat.name}</span>
              </Link>
            )
          })}
        </div>

        {isAuthenticated && (
          <button className="mobile-drawer__logout" onClick={() => { logout(); onClose(); }}>
            <LogOut size={18} /> Sign Out
          </button>
        )}
      </div>
    </div>
  )
}
