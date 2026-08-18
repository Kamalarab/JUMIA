import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import { ChevronRight } from 'lucide-react'
import './Categories.css'

export default function Categories() {
  return (
    <div className="categories-page">
      <div className="container">
        <h1 className="categories-page__title">Shop by Category</h1>
        <p className="categories-page__desc">Explore our wide range of electronics and gadgets</p>
        <div className="categories-page__grid">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="categories-page__card"
            >
              <div className="categories-page__card-image">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <div className="categories-page__card-info">
                <h3>{cat.name}</h3>
                <span className="categories-page__card-count">{cat.productCount} products</span>
              </div>
              <ChevronRight size={18} className="categories-page__card-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
