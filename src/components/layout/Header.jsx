import { useState, useRef, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, Heart, User, Menu, ChevronDown, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useSearch } from '../../context/SearchContext'
import { cn } from '../../utils/cn'
import MegaMenu from './MegaMenu'
import './Header.css'

export default function Header({ onMenuClick }) {
  const [isSticky, setIsSticky] = useState(false)
  const [isMegaOpen, setIsMegaOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const { itemCount } = useCart()
  const { suggestions, recentSearches, search } = useSearch()

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = useCallback((e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput.trim())}`)
      setIsSearchOpen(false)
    }
  }, [searchInput, navigate])

  const handleSearchInput = (value) => {
    setSearchInput(value)
    search(value)
    if (value.trim()) setIsSearchOpen(true)
  }

  return (
    <header className={cn('header', { 'header--sticky': isSticky })}>
      <div className="container header__inner">
        <button className="header__menu-btn" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={24} />
        </button>

        <Link to="/" className="header__logo" aria-label="Tech360 Home">
          <span className="header__logo-icon">T</span>
          <span className="header__logo-text">Tech360</span>
        </Link>

        <div className="header__search" ref={searchRef}>
          <form className="header__search-form" onSubmit={handleSearch}>
            <Search size={18} className="header__search-icon" />
            <input
              type="text"
              className="header__search-input"
              placeholder="Search products, brands, categories..."
              value={searchInput}
              onChange={(e) => handleSearchInput(e.target.value)}
              onFocus={() => searchInput.trim() && setIsSearchOpen(true)}
              aria-label="Search products"
            />
            {searchInput && (
              <button
                type="button"
                className="header__search-clear"
                onClick={() => { setSearchInput(''); setIsSearchOpen(false) }}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </form>
          {isSearchOpen && (
            <div className="header__search-dropdown" role="listbox">
              {suggestions.length > 0 ? (
                <>
                  <p className="header__search-label">Suggestions</p>
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      className="header__search-suggestion"
                      onClick={() => {
                        setSearchInput(s)
                        navigate(`/search?q=${encodeURIComponent(s)}`)
                        setIsSearchOpen(false)
                      }}
                      role="option"
                    >
                      <Search size={14} /> {s}
                    </button>
                  ))}
                </>
              ) : null}
              {recentSearches.length > 0 && !suggestions.length && (
                <>
                  <p className="header__search-label">Recent Searches</p>
                  {recentSearches.map((s, i) => (
                    <button
                      key={i}
                      className="header__search-suggestion"
                      onClick={() => {
                        setSearchInput(s)
                        navigate(`/search?q=${encodeURIComponent(s)}`)
                        setIsSearchOpen(false)
                      }}
                    >
                      <Search size={14} /> {s}
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        <div className="header__actions">
          <div
            className="header__nav-cat"
            onMouseEnter={() => setIsMegaOpen(true)}
            onMouseLeave={() => setIsMegaOpen(false)}
          >
            <button className="header__action-btn header__cat-btn">
              <span>Categories</span>
              <ChevronDown size={14} className={cn({ 'header__chevron--open': isMegaOpen })} />
            </button>
            <MegaMenu isOpen={isMegaOpen} onClose={() => setIsMegaOpen(false)} />
          </div>

          <Link to="/wishlist" className="header__action-btn header__icon-btn" aria-label="Wishlist">
            <Heart size={20} />
          </Link>

          <button className="header__action-btn header__icon-btn" onClick={() => navigate('/cart')} aria-label={`Cart (${itemCount} items)`}>
            <ShoppingCart size={20} />
            {itemCount > 0 && <span className="header__cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>}
          </button>

          {isAuthenticated ? (
            <Link to="/profile" className="header__action-btn header__user-btn" aria-label="Profile">
              <div className="header__avatar">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </Link>
          ) : (
            <Link to="/login" className="header__action-btn header__auth-btn">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
