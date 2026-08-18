export const SITE_NAME = 'Tech360'
export const SITE_DESCRIPTION = 'Premium Electronics Marketplace'
export const FREE_SHIPPING_THRESHOLD = 100
export const SHIPPING_COST = 5.99
export const TAX_RATE = 0.08

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

export const PRICE_RANGES = [
  { label: 'Under KSh 50', min: 0, max: 50 },
  { label: 'KSh 50 - KSh 100', min: 50, max: 100 },
  { label: 'KSh 100 - KSh 500', min: 100, max: 500 },
  { label: 'KSh 500 - KSh 1,000', min: 500, max: 1000 },
  { label: 'Over KSh 1,000', min: 1000, max: Infinity },
]

export const RATING_FILTERS = [4, 3, 2, 1]

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}
