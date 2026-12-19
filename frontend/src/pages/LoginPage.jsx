import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, Lock, Mail, X } from 'lucide-react'
import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import GoogleAuthButton from '../components/auth/GoogleAuthButton'
import {
  getGoogleOAuthUrl,
  loginWithEmail,
  requestPasswordReset,
} from '../services/authApi'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [statusNotice, setStatusNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatusNotice('')

    if (!validate()) return

    setIsSubmitting(true)
    try {
      const response = await loginWithEmail({
        email: email.trim(),
        password,
      })
      const role = (response?.user?.role || '').toLowerCase()
      navigate(role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      const detail = err?.response?.data?.detail
      setStatusNotice(
        detail ||
          'Could not sign in — the OriginAI authentication service is not connected yet.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleSignIn = () => {
    window.location.href = getGoogleOAuthUrl()
  }

  const handleForgotPassword = async () => {
    setErrors({})
    const trimmedEmail = email.trim()
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrors({ email: 'Enter your academic email first to reset your password.' })
      return
    }
    try {
      await requestPasswordReset(trimmedEmail)
      setStatusNotice(`Password reset instructions sent to ${trimmedEmail}.`)
    } catch {
      setStatusNotice(
        'Could not request password reset — the OriginAI authentication service is not connected yet.'
      )
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your research."
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-sky-brand-dark hover:text-ink-primary transition-colors"
          >
            Sign up
          </Link>
        </>
      }
    >
      {/* Google OAuth 2.0 UI button */}
      <GoogleAuthButton
        label="Continue with Google"
        onClick={handleGoogleSignIn}
      />

      {/* Minimal hairline divider */}
      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-sky-brand/20" />
        <span className="text-xs font-medium text-ink-muted">
          or continue with email
        </span>
        <span className="h-px flex-1 bg-sky-brand/20" />
      </div>

      {/* API feedback banner */}
      {statusNotice && (
        <div
          role="status"
          className="mb-4 flex items-start gap-2.5 rounded-xl bg-sky-brand-tint border border-sky-brand/40 px-3.5 py-2.5 text-xs leading-relaxed text-ink-primary"
        >
          <Info
            className="w-4 h-4 text-sky-brand-dark shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span className="flex-1">{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice('')}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-md p-0.5 text-ink-muted hover:bg-sage-brand/30 hover:text-ink-primary cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Email & Password Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput
          id="login-email"
          label="Academic Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
          }}
          placeholder="you@university.edu"
          icon={Mail}
          error={errors.email}
          autoComplete="email"
        />

        <AuthInput
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
          }}
          placeholder="Enter your password"
          icon={Lock}
          error={errors.password}
          autoComplete="current-password"
          rightAction={
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-xs font-medium text-sky-brand-dark hover:text-ink-primary transition-colors cursor-pointer"
            >
              Forgot password?
            </button>
          }
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-xl bg-sky-brand-dark py-2.5 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand disabled:opacity-50 active:scale-[0.99] cursor-pointer"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </AuthLayout>
  )
}
