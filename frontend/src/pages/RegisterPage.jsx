import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, Lock, Mail, User, X } from 'lucide-react'
import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import GoogleAuthButton from '../components/auth/GoogleAuthButton'
import { getGoogleOAuthUrl, registerWithEmail } from '../services/authApi'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: '' }
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { level: 1, label: 'Weak' }
  if (score === 2) return { level: 2, label: 'Good' }
  return { level: 3, label: 'Strong' }
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [errors, setErrors] = useState({})
  const [statusNotice, setStatusNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const strength = getPasswordStrength(password)

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.'
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.'
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Please create a password.'
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!agreedTerms) {
      nextErrors.terms = 'Please accept the Terms of Use and Privacy Policy.'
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
      await registerWithEmail({
        name: fullName.trim(),
        email: email.trim(),
        password,
      })
      navigate('/dashboard')
    } catch (err) {
      const detail = err?.response?.data?.detail
      setStatusNotice(
        detail ||
          'Could not create account — the OriginAI authentication service is not connected yet.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleSignUp = () => {
    window.location.href = getGoogleOAuthUrl()
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start exploring verified academic research."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-sky-brand-dark hover:text-ink-primary transition-colors"
          >
            Sign in
          </Link>
        </>
      }
    >
      {/* Google OAuth 2.0 UI button */}
      <GoogleAuthButton
        label="Sign up with Google"
        onClick={handleGoogleSignUp}
      />

      {/* Minimal hairline divider */}
      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-sky-brand/20" />
        <span className="text-xs font-medium text-ink-muted">
          or sign up with email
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

      {/* Registration Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <AuthInput
          id="register-name"
          label="Full Name"
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value)
            clearError('fullName')
          }}
          placeholder="Alex Rivera"
          icon={User}
          error={errors.fullName}
          autoComplete="name"
        />

        <AuthInput
          id="register-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            clearError('email')
          }}
          placeholder="you@university.edu"
          icon={Mail}
          error={errors.email}
          autoComplete="email"
        />

        <div>
          <AuthInput
            id="register-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              clearError('password')
            }}
            placeholder="At least 8 characters"
            icon={Lock}
            error={errors.password}
            autoComplete="new-password"
          />

          {/* Subtle minimal strength indicator while typing */}
          {password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 gap-1.5">
                {[1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`h-1 flex-1 rounded-full transition-colors ${strength.level >= bar
                        ? strength.level === 1
                          ? 'bg-amber-400'
                          : strength.level === 2
                            ? 'bg-sky-brand'
                            : 'bg-sage-brand-dark'
                        : 'bg-sky-brand/15'
                      }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-ink-muted">
                {strength.label}
              </span>
            </div>
          )}
        </div>

        <AuthInput
          id="register-confirm-password"
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value)
            clearError('confirmPassword')
          }}
          placeholder="Re-enter your password"
          icon={Lock}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        {/* Minimal terms consent */}
        <div className="pt-0.5">
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => {
                setAgreedTerms(e.target.checked)
                clearError('terms')
              }}
              className="mt-0.5 h-4 w-4 rounded border-sky-brand/40 accent-sky-brand-dark cursor-pointer"
            />
            <span>
              I agree to the{' '}
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="font-medium text-sky-brand-dark hover:text-ink-primary underline-offset-2 hover:underline"
              >
                Terms of Use
              </a>{' '}
              and{' '}
              <a
                href="#privacy"
                onClick={(e) => e.preventDefault()}
                className="font-medium text-sky-brand-dark hover:text-ink-primary underline-offset-2 hover:underline"
              >
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1 text-xs text-rose-600">{errors.terms}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-xl bg-sky-brand-dark py-2.5 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand disabled:opacity-50 active:scale-[0.99] cursor-pointer"
        >
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  )
}
