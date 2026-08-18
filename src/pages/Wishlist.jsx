import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'
import toast from 'react-hot-toast'
import './Wishlist.css'

export default function Wishlist() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist()
  const { addItem } = useCart()

  const handleAddToCart = (product) => {
    addItem(product)
    toast.success(`${product.name} added to cart`)
  }

  if (items.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist__empty">
            <Heart size={64} />
            <h2>Your wishlist is empty</h2>
            <p>Save your favorite items here.</p>
            <Link to="/products">
              <Button>Browse Products</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist__header">
          <h1 className="wishlist__title">My Wishlist ({items.length} items)</h1>
          <button className="wishlist__clear" onClick={clearWishlist}>Clear All</button>
        </div>
        <div className="wishlist__grid">
          {items.map(product => (
            <div key={product.id} className="wishlist__item">
              <Link to={`/product/${product.id}`} className="wishlist__item-image">
                <img src={product.image} alt={product.name} />
              </Link>
              <div className="wishlist__item-info">
                <span className="wishlist__item-brand">{product.brand}</span>
                <Link to={`/product/${product.id}`} className="wishlist__item-name">{product.name}</Link>
                <span className="wishlist__item-price">{formatPrice(product.price)}</span>
              </div>
              <div className="wishlist__item-actions">
                <button className="wishlist__item-cart" onClick={() => handleAddToCart(product)}>
                  <ShoppingBag size={16} /> Add to Cart
                </button>
                <button className="wishlist__item-remove" onClick={() => removeFromWishlist(product.id)} aria-label="Remove">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
