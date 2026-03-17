import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('verilex_user')
      if (stored) setUser(JSON.parse(stored))
    } catch (e) {
      localStorage.removeItem('verilex_user')
    }
    setLoading(false)
  }, [])

  const login = (userData) => {
    const user = { ...userData, id: Date.now(), createdAt: new Date().toISOString() }
    setUser(user)
    localStorage.setItem('verilex_user', JSON.stringify(user))
    return user
  }

  const register = (userData) => {
    const user = { ...userData, id: Date.now(), createdAt: new Date().toISOString(), kycStatus: 'pending', loanLimit: 500000 }
    setUser(user)
    localStorage.setItem('verilex_user', JSON.stringify(user))
    return user
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('verilex_user')
  }

  const updateUser = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('verilex_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
