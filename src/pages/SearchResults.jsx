import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import ProductCard from '../components/product/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import { fetchProducts } from '../services/api'
import './SearchResults.css'

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const query = searchParams.get('q') || ''

  useEffect(() => {
    if (!query) {
      setProducts([])
      setLoading(false)
      return
    }
    setLoading(true)
    fetchProducts({ search: query }).then(res => {
      setProducts(res.products)
      setLoading(false)
    })
  }, [query])

  return (
    <div className="search-results-page">
      <div className="container">
        <div className="search-results__header">
          <Search size={20} />
          <div>
            <h1 className="search-results__title">
              {loading ? 'Searching...' : `${products.length} results for "${query}"`}
            </h1>
            {!loading && products.length > 0 && (
              <p className="search-results__subtitle">
                Showing {products.length} product{products.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="search-results__empty">
            <Search size={48} />
            <h3>No results found</h3>
            <p>We couldn't find any products matching "{query}". Try a different search term.</p>
            <Link to="/products" className="search-results__browse">Browse all products</Link>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
