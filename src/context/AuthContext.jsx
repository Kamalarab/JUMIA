import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext()

const DEMO_USER = {
  id: 'user_1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1 234 567 890',
  avatar: null,
  addresses: [
    {
      id: 'addr_1',
      label: 'Home',
      street: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'US',
      isDefault: true,
    },
  ],
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email, password) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setUser(DEMO_USER)
    setIsLoading(false)
    return true
  }, [])

  const register = useCallback(async (data) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setUser({ id: 'user_new', ...data })
    setIsLoading(false)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const updateProfile = useCallback(async (data) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))
    setUser(prev => ({ ...prev, ...data }))
    setIsLoading(false)
    return true
  }, [])

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
