import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { formatPrice, formatDiscount } from '../../utils/format'
import { cn } from '../../utils/cn'
import Badge from '../ui/Badge'
import Rating from '../ui/Rating'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const discount = formatDiscount(product.originalPrice, product.price)

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__link">
        <div className="product-card__image-wrap">
          {!imgLoaded && <div className="product-card__image-placeholder" />}
          <img
            src={product.image}
            alt={product.name}
            className={cn('product-card__image', { 'product-card__image--loaded': imgLoaded })}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
          />
          <div className="product-card__badges">
            {discount > 0 && (
              <Badge variant="danger">-{discount}%</Badge>
            )}
            {product.featured && (
              <Badge variant="primary">Featured</Badge>
            )}
          </div>
          <button
            className={cn('product-card__wishlist', {
              'product-card__wishlist--active': isInWishlist(product.id),
            })}
            onClick={(e) => {
              e.preventDefault()
              toggleWishlist(product)
            }}
            aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={18}
              fill={isInWishlist(product.id) ? 'var(--danger)' : 'none'}
              color={isInWishlist(product.id) ? 'var(--danger)' : 'var(--text-secondary)'}
            />
          </button>
          <button className="product-card__quick-view" aria-label="Quick view">
            <Eye size={16} />
            <span>Quick View</span>
          </button>
        </div>
        <div className="product-card__info">
          <span className="product-card__brand">{product.brand}</span>
          <h3 className="product-card__name">{product.name}</h3>
          <Rating value={product.rating} reviews={product.reviews} />
          <div className="product-card__pricing">
            <span className="product-card__price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="product-card__old-price">{formatPrice(product.originalPrice)}</span>
                <span className="product-card__savings">Save {formatPrice(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>
        </div>
      </Link>
      <div className="product-card__actions">
        <button
          className="product-card__add-cart"
          onClick={() => addItem(product)}
          disabled={!product.inStock}
        >
          <ShoppingCart size={16} />
          <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  )
}
