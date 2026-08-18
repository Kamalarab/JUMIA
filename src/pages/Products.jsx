import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Grid3X3, List, X } from 'lucide-react'
import ProductCard from '../components/product/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import Button from '../components/ui/Button'
import { fetchProducts } from '../services/api'
import { SORT_OPTIONS, PRICE_RANGES, RATING_FILTERS } from '../constants'
import { cn } from '../utils/cn'
import './Products.css'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('q') || '',
    sort: 'popular',
    minPrice: '',
    maxPrice: '',
    brands: [],
    minRating: 0,
    inStock: false,
  })

  useEffect(() => {
    setLoading(true)
    const params = Object.fromEntries(searchParams.entries())
    const activeFilters = { ...filters }
    if (params.category) activeFilters.category = params.category
    if (params.q) activeFilters.search = params.q
    if (params.sort) activeFilters.sort = params.sort

    fetchProducts(activeFilters).then(res => {
      setProducts(res.products)
      setLoading(false)
    })
  }, [searchParams])

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({ category: '', search: '', sort: 'popular', minPrice: '', maxPrice: '', brands: [], minRating: 0, inStock: false })
    setSearchParams({})
  }

  const hasFilters = filters.category || filters.search || filters.minPrice || filters.maxPrice || filters.brands.length || filters.minRating || filters.inStock

  const activeCategory = searchParams.get('category')

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-page__header">
          <div>
            <h1 className="products-page__title">
              {activeCategory
                ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
                : 'All Products'
              }
            </h1>
            <p className="products-page__count">{products.length} products found</p>
          </div>
          <div className="products-page__controls">
            <select
              className="products-page__sort"
              value={filters.sort}
              onChange={(e) => {
                updateFilter('sort', e.target.value)
                setSearchParams(prev => { prev.set('sort', e.target.value); return prev })
              }}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={cn({ 'products-page__filter-active': hasFilters })}
            >
              <SlidersHorizontal size={16} /> Filters
            </Button>
          </div>
        </div>

        <div className="products-page__layout">
          <aside className={cn('products-page__sidebar', { 'products-page__sidebar--open': showFilters })}>
            <div className="products-page__sidebar-header">
              <h3>Filters</h3>
              <button className="products-page__sidebar-close" onClick={() => setShowFilters(false)}>
                <X size={20} />
              </button>
            </div>

            {hasFilters && (
              <button className="products-page__clear" onClick={clearFilters}>
                Clear All Filters
              </button>
            )}

            <div className="filter-section">
              <h4 className="filter-section__title">Price Range</h4>
              <div className="filter-section__range">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => updateFilter('minPrice', e.target.value)}
                  className="filter-section__input"
                />
                <span>—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => updateFilter('maxPrice', e.target.value)}
                  className="filter-section__input"
                />
              </div>
              <div className="filter-section__presets">
                {PRICE_RANGES.map((range, i) => (
                  <button
                    key={i}
                    className="filter-section__preset"
                    onClick={() => {
                      updateFilter('minPrice', range.min)
                      updateFilter('maxPrice', range.max === Infinity ? '' : range.max)
                    }}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h4 className="filter-section__title">Rating</h4>
              {RATING_FILTERS.map(r => (
                <label key={r} className="filter-section__checkbox">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === r}
                    onChange={() => updateFilter('minRating', filters.minRating === r ? 0 : r)}
                  />
                  <span>{r}+ stars</span>
                </label>
              ))}
            </div>

            <div className="filter-section">
              <label className="filter-section__checkbox">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => updateFilter('inStock', e.target.checked)}
                />
                <span>In Stock Only</span>
              </label>
            </div>

            <Button fullWidth onClick={() => setShowFilters(false)}>Apply Filters</Button>
          </aside>

          <div className="products-page__content">
            {loading ? (
              <div className="product-grid">
                {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="products-page__empty">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms.</p>
                {hasFilters && <Button onClick={clearFilters} variant="outline">Clear Filters</Button>}
              </div>
            ) : (
              <div className="product-grid">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
