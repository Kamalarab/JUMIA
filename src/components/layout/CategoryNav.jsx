import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Smartphone, Laptop, Gamepad2, Tv, Watch, Headphones, Wifi, PocketKnife as Kitchen, Cpu, Camera } from 'lucide-react'
import { categories } from '../../data/categories'
import './CategoryNav.css'

const categoryIcons = {
  phones: Smartphone,
  laptops: Laptop,
  gaming: Gamepad2,
  tvs: Tv,
  'smart-watches': Watch,
  audio: Headphones,
  networking: Wifi,
  accessories: Kitchen,
  'smart-home': Cpu,
  cameras: Camera,
}

export default function CategoryNav() {
  const scrollRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const scroll = (direction) => {
    const container = scrollRef.current
    if (!container) return
    const amount = 300
    const newScroll = container.scrollLeft + (direction === 'left' ? -amount : amount)
    container.scrollTo({ left: newScroll, behavior: 'smooth' })
  }

  const handleScroll = () => {
    const container = scrollRef.current
    if (!container) return
    setShowLeftArrow(container.scrollLeft > 20)
    setShowRightArrow(container.scrollLeft < container.scrollWidth - container.clientWidth - 20)
  }

  return (
    <nav className="category-nav" aria-label="Category navigation">
      <div className="container category-nav__inner">
        {showLeftArrow && (
          <button className="category-nav__arrow category-nav__arrow--left" onClick={() => scroll('left')} aria-label="Scroll left">
            <ChevronLeft size={18} />
          </button>
        )}
        <div className="category-nav__list" ref={scrollRef} onScroll={handleScroll}>
          <Link to="/products" className="category-nav__item category-nav__item--all">
            <span>All</span>
          </Link>
          {categories.map(cat => {
            const Icon = categoryIcons[cat.id]
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="category-nav__item"
              >
                {Icon && <Icon size={18} />}
                <span>{cat.name}</span>
              </Link>
            )
          })}
        </div>
        {showRightArrow && (
          <button className="category-nav__arrow category-nav__arrow--right" onClick={() => scroll('right')} aria-label="Scroll right">
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </nav>
  )
}
