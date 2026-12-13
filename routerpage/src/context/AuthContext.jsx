import { useEffect, useState } from 'react'
import { AuthContext } from './auth.js'
import { API_URL } from '../api.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadProfile() {
      try {
        const response = await fetch(`${API_URL}/profile/me`, {
          credentials: 'include', signal: controller.signal,
        })
        if (response.status === 401) return
        if (!response.ok) throw new Error('Could not load your profile.')
        const profile = await response.json()
        if (!controller.signal.aborted) setUser(profile)
      } catch (err) {
        if (err.name !== 'AbortError') setError('Could not reach the backend. Check that FastAPI is running and refresh the page.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadProfile()
    return () => controller.abort()
  }, [])

  async function logout() {
    setError('')
    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST', credentials: 'include',
      })
      if (!response.ok) throw new Error('Could not sign out. Please try again.')
      setUser(null)
    } catch {
      setError('Could not sign out. Check your connection and try again.')
    }
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  )
}
