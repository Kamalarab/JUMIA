import { products } from '../data/products'

const delay = (ms) => new Promise(r => setTimeout(r, ms))

export async function fetchProducts(filters = {}) {
  await delay(300)
  let result = [...products]

  if (filters.category) {
    result = result.filter(p => p.category === filters.category)
  }
  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    )
  }
  if (filters.minPrice !== undefined && filters.minPrice !== '') {
    result = result.filter(p => p.price >= Number(filters.minPrice))
  }
  if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
    result = result.filter(p => p.price <= Number(filters.maxPrice))
  }
  if (filters.brands && filters.brands.length > 0) {
    result = result.filter(p => filters.brands.includes(p.brand))
  }
  if (filters.minRating) {
    result = result.filter(p => p.rating >= filters.minRating)
  }
  if (filters.inStock) {
    result = result.filter(p => p.inStock)
  }
  if (filters.sort) {
    switch (filters.sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'newest': result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break
      default: result.sort((a, b) => b.sales - a.sales); break
    }
  }

  return { products: result, total: result.length }
}

export async function fetchProductById(id) {
  await delay(200)
  return products.find(p => p.id === id) || null
}

export async function fetchFeaturedProducts() {
  await delay(200)
  return products.filter(p => p.featured).slice(0, 8)
}

export async function fetchBestSellers() {
  await delay(200)
  return [...products].sort((a, b) => b.sales - a.sales).slice(0, 8)
}

export async function fetchNewArrivals() {
  await delay(200)
  return [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8)
}

export async function fetchProductsByCategory(category) {
  await delay(200)
  return products.filter(p => p.category === category)
}

export async function fetchRelatedProducts(productId, category) {
  await delay(200)
  return products.filter(p => p.category === category && p.id !== productId).slice(0, 4)
}

export async function fetchDeals() {
  await delay(200)
  return products.filter(p => p.discount > 0).sort((a, b) => b.discount - a.discount).slice(0, 6)
}
