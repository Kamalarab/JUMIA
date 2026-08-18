import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Laptop, Smartphone, Gamepad2, Tv, Watch, Headphones, Wifi, PocketKnife as Kitchen, Camera, Cpu } from 'lucide-react'
import { categories } from '../../data/categories'
import { cn } from '../../utils/cn'
import './MegaMenu.css'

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

export default function MegaMenu({ isOpen, onClose }) {
  const [activeCategory, setActiveCategory] = useState(null)

  return (
    <div
      className={cn('mega-menu', { 'mega-menu--open': isOpen })}
      onMouseEnter={() => {}}
      onMouseLeave={onClose}
      role="navigation"
      aria-label="Category navigation"
    >
      <div className="container mega-menu__inner">
        <div className="mega-menu__categories">
          {categories.map(cat => {
            const Icon = categoryIcons[cat.id]
            return (
              <button
                key={cat.id}
                className={cn('mega-menu__cat-btn', {
                  'mega-menu__cat-btn--active': activeCategory === cat.id,
                })}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => { onClose(); }}
              >
                <Link to={`/products?category=${cat.slug}`} className="mega-menu__cat-link">
                  {Icon && <Icon size={20} />}
                  <span>{cat.name}</span>
                  <ChevronDown size={14} className="mega-menu__chevron" />
                </Link>
              </button>
            )
          })}
        </div>
        {activeCategory && (
          <div className="mega-menu__sub">
            <Link
              to={`/products?category=${categories.find(c => c.id === activeCategory)?.slug}`}
              className="mega-menu__view-all"
              onClick={onClose}
            >
              View All {categories.find(c => c.id === activeCategory)?.name} →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
