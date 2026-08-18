import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingCart, Share2, ChevronRight, Minus, Plus, Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { fetchProductById, fetchRelatedProducts } from '../services/api'
import { formatPrice, formatDiscount } from '../utils/format'
import Rating from '../components/ui/Rating'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProductCard from '../components/product/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import toast from 'react-hot-toast'
import './ProductDetails.css'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState('specs')
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  useEffect(() => {
    async function load() {
      setLoading(true)
      const p = await fetchProductById(id)
      setProduct(p)
      if (p) {
        const r = await fetchRelatedProducts(id, p.category)
        setRelated(r)
      }
      setLoading(false)
    }
    load()
    setQty(1)
    setActiveImage(0)
  }, [id])

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="product-details__loading">
            {Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="product-details__not-found">
            <h2>Product not found</h2>
            <Link to="/products">Browse products</Link>
          </div>
        </div>
      </div>
    )
  }

  const discount = formatDiscount(product.originalPrice, product.price)
  const images = [product.image, product.image, product.image]

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`}>{product.category}</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </nav>

        <div className="product-details">
          <div className="product-details__gallery">
            <div className="product-details__main-image">
              <img src={images[activeImage]} alt={product.name} />
              {discount > 0 && (
                <Badge variant="danger" size="md" className="product-details__discount-badge">
                  -{discount}%
                </Badge>
              )}
            </div>
            <div className="product-details__thumbs">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`product-details__thumb ${i === activeImage ? 'product-details__thumb--active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-details__info">
            <span className="product-details__brand">{product.brand}</span>
            <h1 className="product-details__name">{product.name}</h1>

            <Rating value={product.rating} reviews={product.reviews} size={16} />

            <div className="product-details__pricing">
              <span className="product-details__price">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="product-details__old-price">{formatPrice(product.originalPrice)}</span>
                  <span className="product-details__savings">Save {formatPrice(product.originalPrice - product.price)}</span>
                </>
              )}
            </div>

            <p className="product-details__desc">{product.description}</p>

            <div className="product-details__meta">
              <div className="product-details__meta-item">
                <span className="product-details__meta-label">Availability</span>
                <span className={`product-details__meta-value ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="product-details__qty">
              <span className="product-details__qty-label">Quantity</span>
              <div className="product-details__qty-controls">
                <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}>
                  <Minus size={16} />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(99, qty + 1))} disabled={qty >= 99}>
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="product-details__actions">
              <Button size="lg" fullWidth onClick={handleAddToCart} disabled={!product.inStock}>
                <ShoppingCart size={18} />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <button
                className={`product-details__wishlist-btn ${isInWishlist(product.id) ? 'wishlist-active' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
              >
                <Heart size={20} fill={isInWishlist(product.id) ? 'var(--danger)' : 'none'} />
              </button>
              <button className="product-details__share-btn" aria-label="Share">
                <Share2 size={20} />
              </button>
            </div>

            <div className="product-details__delivery">
              <div className="product-details__delivery-item">
                <Truck size={18} />
                <div>
                  <strong>Free Delivery</strong>
                  <span>Arrives in 3-5 business days</span>
                </div>
              </div>
              <div className="product-details__delivery-item">
                <ShieldCheck size={18} />
                <div>
                  <strong>1 Year Warranty</strong>
                  <span>Official manufacturer warranty</span>
                </div>
              </div>
              <div className="product-details__delivery-item">
                <RotateCcw size={18} />
                <div>
                  <strong>30-Day Returns</strong>
                  <span>Easy returns, free shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="product-details__tabs">
          <div className="product-details__tabs-header">
            {['specs', 'description', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`product-details__tab ${activeTab === tab ? 'product-details__tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'specs' ? 'Specifications' : tab === 'description' ? 'Description' : 'Reviews'}
              </button>
            ))}
          </div>
          <div className="product-details__tab-content">
            {activeTab === 'specs' && (
              <div className="product-details__specs">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="product-details__spec-row">
                    <span className="product-details__spec-key">{key}</span>
                    <span className="product-details__spec-value">{value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'description' && (
              <div className="product-details__desc-full">
                <p>{product.description}</p>
                <p>Experience cutting-edge technology with the {product.name}. Engineered for performance, designed for elegance.</p>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="product-details__reviews">
                <p className="product-details__reviews-empty">No reviews yet. Be the first to review!</p>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="section">
            <h2 className="section-title">Related Products</h2>
            <div className="product-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
