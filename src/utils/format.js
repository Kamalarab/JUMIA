export function formatPrice(price) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
  }).format(price)
}

export function formatDiscount(original, discounted) {
  if (!original || !discounted) return 0
  return Math.round(((original - discounted) / original) * 100)
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatRating(rating) {
  return Math.round(rating * 10) / 10
}

export function truncate(str, length = 100) {
  if (!str) return ''
  if (str.length <= length) return str
  return str.slice(0, length).trimEnd() + '...'
}

export function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}
