import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth.js'
import { API_URL } from '../../api.js'

export default function Auth({ mode }) {
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const isSignUp = mode === 'signup'
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const inputClass = 'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-orange-700 focus:ring-2 focus:ring-orange-200'

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    const form = event.currentTarget
    const data = new FormData(form)

    if (isSignUp && data.get('password') !== data.get('confirmPassword')) {
      setError('Your passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        email: data.get('email').trim(),
        password: data.get('password'),
      }

      if (isSignUp) {
        payload.name = data.get('name').trim()
      }

      const endpoint = isSignUp ? 'signup' : 'login'
      const response = await fetch(`${API_URL}/auth/${endpoint}`, {
        credentials: 'include',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) {
        const detail = Array.isArray(result.detail)
          ? result.detail.map((item) => item.msg).join(' ')
          : result.detail
        throw new Error(detail || 'Request failed.')
      }
      if (!isSignUp) {
        setUser({ id: result.id, name: result.name, email: result.email })
        navigate('/profile', { replace: true })
        return
      }
      setMessage(`Account created for ${result.name}.`)
      form.reset()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-orange-50 px-4 py-12 sm:py-16">
      <section aria-labelledby="auth-heading" className="w-full max-w-md rounded-2xl border border-orange-100 bg-white p-6 text-left shadow-sm sm:p-8">
        <div className="mb-8 flex rounded-lg bg-orange-50 p-1" aria-label="Account options">
          <Link to="/login" aria-current={!isSignUp ? 'page' : undefined} className={`flex-1 rounded-md px-4 py-2 text-center text-sm font-medium ${!isSignUp ? 'bg-orange-700 text-white shadow-sm' : 'text-orange-800 hover:bg-orange-100'}`}>
            Sign in
          </Link>
          <Link to="/signup" aria-current={isSignUp ? 'page' : undefined} className={`flex-1 rounded-md px-4 py-2 text-center text-sm font-medium ${isSignUp ? 'bg-orange-700 text-white shadow-sm' : 'text-orange-800 hover:bg-orange-100'}`}>
            Sign up
          </Link>
        </div>

        <h1 id="auth-heading" style={{ color: '#111827', fontSize: '30px', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
          {isSignUp ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mb-6 text-sm text-gray-600">
          {isSignUp ? 'Enter your details to get started.' : 'Sign in with your email and password.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <div>
              <label htmlFor="name" className="text-sm font-medium text-gray-800">Full name</label>
              <input id="name" name="name" autoComplete="name" required className={inputClass} placeholder="Your full name" />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-800">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-800">Password</label>
            <input id="password" name="password" type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} minLength={isSignUp ? 8 : undefined} required className={inputClass} aria-describedby={isSignUp ? 'password-hint' : undefined} />
            {isSignUp && <p id="password-hint" className="mt-2 text-xs text-gray-500">Use at least 8 characters.</p>}
          </div>
          {isSignUp && (
            <div>
              <label htmlFor="confirm-password" className="text-sm font-medium text-gray-800">Confirm password</label>
              <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required className={inputClass} />
            </div>
          )}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-orange-50 p-3 text-sm text-orange-900">{message}</p>}
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-orange-700 px-5 py-3 font-medium text-white hover:bg-orange-800 focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-60">
            {loading ? (isSignUp ? 'Creating account...' : 'Signing in...') : isSignUp ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {isSignUp ? 'Already have an account? ' : 'New here? '}
          <Link to={isSignUp ? '/login' : '/signup'} className="font-medium text-orange-700 hover:underline">
            {isSignUp ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </section>
    </main>
  )
}
