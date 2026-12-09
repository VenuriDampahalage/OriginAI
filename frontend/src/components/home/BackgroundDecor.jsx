function LeafSprig({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 110 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      {/* Gentle curved stem */}
      <path
        d="M14 118C32 92 54 62 84 26"
        stroke="#92B88F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Top tip leaf */}
      <path
        d="M84 26C86 14 96 8 104 10C102 22 93 29 84 26Z"
        fill="#B8D2B9"
      />
      {/* Upper left leaf */}
      <path
        d="M64 50C52 38 50 22 57 14C68 20 72 36 64 50Z"
        fill="#A4C79F"
      />
      {/* Upper right leaf */}
      <path
        d="M66 49C79 44 93 48 99 56C88 64 74 61 66 49Z"
        fill="#B8D2B9"
      />
      {/* Lower left leaf */}
      <path
        d="M42 79C29 69 25 53 31 44C43 49 49 64 42 79Z"
        fill="#B8D2B9"
      />
      {/* Lower right leaf */}
      <path
        d="M44 77C58 72 72 77 77 86C66 93 52 90 44 77Z"
        fill="#A4C79F"
      />
    </svg>
  )
}

export function SmallLeafCluster({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M12 68C25 54 38 40 54 22"
        stroke="#8BB488"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M54 22C56 13 64 9 70 11C68 20 61 25 54 22Z"
        fill="#B8D2B9"
      />
      <path
        d="M38 40C28 33 26 21 31 15C40 19 43 31 38 40Z"
        fill="#A1C49D"
      />
      <path
        d="M39 39C49 36 60 39 64 46C55 51 45 48 39 39Z"
        fill="#B8D2B9"
      />
    </svg>
  )
}

export default function BackgroundDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* Top-left Fresh Sky Blue organic watercolor wash */}
      <div
        className="absolute -left-24 top-16 h-80 w-72 rounded-[48%_52%_60%_40%/46%_44%_56%_54%] bg-sky-brand/16 blur-sm"
      />

      {/* Mid-right Soft Sage organic wash */}
      <div
        className="absolute -right-28 top-24 h-96 w-80 rounded-[56%_44%_48%_52%/50%_58%_42%_50%] bg-sage-brand/22 blur-sm"
      />

      {/* Lower-left subtle Sky Blue wash */}
      <div
        className="absolute -left-20 bottom-36 h-64 w-64 rounded-[52%_48%_40%_60%/55%_45%_55%_45%] bg-sage-brand/14 blur-md"
      />

      {/* Top-left leaf sprig */}
      <LeafSprig className="hidden sm:block absolute -left-2 top-8 w-24 md:w-28 opacity-85" />

      {/* Top-right leaf sprig */}
      <LeafSprig
        flip
        className="hidden sm:block absolute -right-2 top-6 w-24 md:w-28 opacity-85"
      />

      {/* Mid-left floating leaf sprig */}
      <SmallLeafCluster className="hidden lg:block absolute left-10 top-[36%] w-20 opacity-80" />

      {/* Mid-right floating leaf sprig */}
      <SmallLeafCluster
        flip
        className="hidden lg:block absolute right-10 top-[40%] w-20 opacity-80"
      />
    </div>
  )
}
