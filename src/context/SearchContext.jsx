import { createContext, useContext, useState, useCallback, useRef } from 'react'

const SearchContext = createContext()

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const debounceRef = useRef(null)

  const search = useCallback((value) => {
    setQuery(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!value.trim()) {
      setSuggestions([])
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    debounceRef.current = setTimeout(() => {
      const mock = MOCK_SUGGESTIONS.filter(s =>
        s.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5)
      setSuggestions(mock)
      setIsLoading(false)
    }, 300)
  }, [])

  const addRecentSearch = useCallback((term) => {
    setRecentSearches(prev =>
      [term, ...prev.filter(s => s !== term)].slice(0, 5)
    )
  }, [])

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([])
  }, [])

  const openSearch = useCallback(() => setIsOpen(true), [])
  const closeSearch = useCallback(() => {
    setIsOpen(false)
    setSuggestions([])
  }, [])

  return (
    <SearchContext.Provider value={{
      query,
      suggestions,
      recentSearches,
      isOpen,
      isLoading,
      search,
      addRecentSearch,
      clearRecentSearches,
      openSearch,
      closeSearch,
      setQuery,
    }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) throw new Error('useSearch must be used within SearchProvider')
  return context
}

const MOCK_SUGGESTIONS = [
  'iPhone 16 Pro Max',
  'MacBook Pro M4',
  'Samsung Galaxy S25 Ultra',
  'PlayStation 5 Pro',
  'AirPods Pro 3',
  'iPad Air M4',
  'Dell XPS 16',
  'Sony WH-1000XM6',
  'RTX 5090',
  'Apple Watch Ultra 3',
]
