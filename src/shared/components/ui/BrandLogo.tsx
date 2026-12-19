import React, { useId } from 'react'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  iconOnly?: boolean
  badge?: string
  className?: string
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  iconOnly = false,
  badge,
  className = '',
}) => {
  const uid = useId()
  const crimsonId = `${uid}-crimson`
  const goldId = `${uid}-gold`
  const iconDims =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8'
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg'

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Custom 9:16 Vertical Reel Frame + Play/D Monogram SVG */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={crimsonId} x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF2E54" />
            <stop offset="100%" stopColor="#C81038" />
          </linearGradient>
          <linearGradient id={goldId} x1="6" y1="4" x2="30" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B841" />
            <stop offset="100%" stopColor="#F5B841" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Outer dark rounded tile */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#111118"
          stroke={`url(#${goldId})`}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Vertical 9:16 reel frame */}
        <rect
          x="8"
          y="4.5"
          width="20"
          height="27"
          rx="4.5"
          fill={`url(#${crimsonId})`}
        />

        {/* Subtle film reel notches on left & right edge */}
        <rect x="4.2" y="9" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.85" />
        <rect x="4.2" y="16.25" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.55" />
        <rect x="4.2" y="23.5" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.85" />

        <rect x="29.8" y="9" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.85" />
        <rect x="29.8" y="16.25" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.55" />
        <rect x="29.8" y="23.5" width="2" height="3.5" rx="1" fill="#F5B841" fillOpacity="0.85" />

        {/* Stylized Play Triangle / D-cut inside the 9:16 screen */}
        <path
          d="M14.5 12.2C14.5 11.42 15.35 10.94 16.02 11.34L23.4 15.8C24.04 16.19 24.04 17.12 23.4 17.51L16.02 21.97C15.35 22.37 14.5 21.89 14.5 21.11V12.2Z"
          fill="#F8FAFC"
        />
        {/* Gold accent dot at bottom of screen */}
        <rect x="15" y="26.5" width="6" height="1.6" rx="0.8" fill="#F5B841" />
      </svg>

      {!iconOnly && (
        <span className={`font-display ${textSize} tracking-tight leading-none flex items-center gap-1.5`}>
          <span>
            <span className="font-bold text-[#F8FAFC]">Dizi</span>
            <span className="font-extrabold text-[#FF2E54]">Reels</span>
          </span>
          {badge && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
              {badge}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
