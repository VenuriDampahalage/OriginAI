import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Lock, Mail, X } from 'lucide-react'
import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import GoogleAuthButton from '../components/auth/GoogleAuthButton'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [statusNotice, setStatusNotice] = useState('')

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

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatusNotice('')

    if (!validate()) return

    setStatusNotice(
      `Signed in as ${email.trim()} (frontend preview — backend auth will be connected later).`
    )
  }

  const handleGoogleSignIn = () => {
    setErrors({})
    setStatusNotice(
      'Google OAuth 2.0 sign-in selected (UI preview — backend integration coming later).'
    )
  }

  const handleForgotPassword = () => {
    setErrors({})
    setStatusNotice(
      'Password reset is a frontend placeholder for now — no email was sent.'
    )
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

      {/* Frontend-only feedback banner */}
      {statusNotice && (
        <div
          role="status"
          className="mb-4 flex items-start gap-2.5 rounded-xl bg-sage-brand-tint border border-sage-brand/50 px-3.5 py-2.5 text-xs leading-relaxed text-ink-primary"
        >
          <CheckCircle2
            className="w-4 h-4 text-sage-brand-dark shrink-0 mt-0.5"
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
          className="mt-2 w-full rounded-xl bg-sky-brand-dark py-2.5 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand active:scale-[0.99] cursor-pointer"
        >
          Sign in
        </button>
      </form>
    </AuthLayout>
  )
}
