import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiLock, FiMail, FiArrowLeft } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext.jsx'

export default function OwnerLogin() {
  const { login, resetPassword, isFirebaseConfigured } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate('/owner')
    } catch (err) {
      setError(err.message || 'Invalid owner credentials.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      setError('Enter your owner email address first.')
      return
    }
    setError('')
    try {
      await resetPassword(email.trim())
      setMessage('Password reset email sent. Check your inbox.')
    } catch (err) {
      setError(err.message || 'Could not send reset email.')
    }
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-surface border border-line rounded-3xl p-8 shadow-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink mb-6"
        >
          <FiArrowLeft size={14} />
          <span>Back to Café</span>
        </Link>

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-2">
          Owner Portal
        </p>
        <h1 className="font-display text-3xl text-ink mb-2">Velvet &amp; Bean</h1>
        <p className="text-sm text-muted font-body mb-6">
          Sign in with your authorized owner account to manage orders, menu, and settings.
        </p>

        {!isFirebaseConfigured && (
          <div className="mb-5 p-3.5 rounded-2xl bg-clay-light border border-clay/30 text-xs text-espresso font-body">
            Firebase client config (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, etc.) is
            required in `frontend/.env` for owner authentication.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-muted mb-1.5">
              Owner Email
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={15} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@velvetandbean.cafe"
                className="w-full bg-cream border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-muted mb-1.5">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={15} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-cream border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-700 font-body">{error}</p>}
          {message && <p className="text-xs text-sage-dark font-body">{message}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-cream py-3 rounded-full font-body text-sm font-medium hover:bg-gold hover:text-ink transition-colors disabled:opacity-40"
          >
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <button
          type="button"
          onClick={handleForgotPassword}
          className="mt-4 w-full text-center text-xs font-body text-muted hover:text-ink underline"
        >
          Forgot password?
        </button>
      </div>
    </div>
  )
}
