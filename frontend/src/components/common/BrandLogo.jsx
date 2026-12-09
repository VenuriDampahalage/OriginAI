import { Link } from 'react-router-dom'

export function SproutMark({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M18 30C18 24.5 18.4 19.8 19.6 16"
        stroke="#6D9770"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path
        d="M18.2 21.5C12.2 22 7.5 18.6 7 13.4C12.5 12.8 17.4 15.6 18.2 21.5Z"
        fill="#B8D2B9"
        stroke="#6D9770"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Right leaf */}
      <path
        d="M19.2 17.5C20.2 11.2 24.8 7.5 30.2 8.2C29.8 14 25.4 18.4 19.2 17.5Z"
        fill="#8FB98D"
        stroke="#5E8762"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Subtle leaf vein highlight */}
      <path
        d="M10.5 15.6C13.2 16.6 15.4 18.2 17.1 20.1"
        stroke="#F5FAF8"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

export default function BrandLogo({ to = '/', size = 'md' }) {
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 group focus:outline-none"
      aria-label="OriginAI Home"
    >
      <SproutMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3" />
      <span
        className={`font-display font-extrabold tracking-tight text-ink-primary ${textSizes[size]}`}
      >
        Origin<span className="text-sky-brand-dark">AI</span>
      </span>
    </Link>
  )
}
