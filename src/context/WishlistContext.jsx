import { createContext, useContext, useReducer, useCallback } from 'react'

const WishlistContext = createContext()

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': {
      const exists = state.items.some(i => i.id === action.payload.id)
      if (exists) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) }
      }
      return { ...state, items: [...state.items, action.payload] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] })

  const toggleWishlist = useCallback((product) => {
    dispatch({ type: 'TOGGLE', payload: product })
  }, [])

  const removeFromWishlist = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id })
  }, [])

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const isInWishlist = useCallback((id) => {
    return state.items.some(i => i.id === id)
  }, [state.items])

  return (
    <WishlistContext.Provider value={{
      items: state.items,
      count: state.items.length,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      isInWishlist,
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within WishlistProvider')
  return context
}
