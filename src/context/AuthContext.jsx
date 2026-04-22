import { createContext, useState, useEffect, useContext } from 'react'

export const AuthContext = createContext()

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // CHECK LOCALSTORAGE ON APP LOAD
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // LOGIN FUNCTION
  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // LOGOUT FUNCTION
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // CHECK IF USER IS AUTHENTICATED
  const isAuthenticated = () => {
    return user !== null
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

// CUSTOM HOOK FOR USING AUTH CONTEXT
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}