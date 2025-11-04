import React, { createContext, useContext, useEffect, useState } from 'react'
import { api, SERVER_URL } from '../api.js'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refresh = async () => {
    try {
      const { data } = await api.get('/auth/user')
      setUser(data.user)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const logout = async () => {
    await api.get('/auth/logout')
    setUser(null)
  }

  const loginUrl = provider => `${SERVER_URL}/auth/${provider}`

  return (
    <AuthCtx.Provider value={{ user, loading, refresh, logout, loginUrl }}>
      {children}
    </AuthCtx.Provider>
  )
}

export function useAuth() {
  return useContext(AuthCtx)
}
