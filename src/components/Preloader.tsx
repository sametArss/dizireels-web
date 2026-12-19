import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'

interface BrandSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

/** Reusable orbital spinner with DiziReels icon logo inside */
export const BrandSpinner: React.FC<BrandSpinnerProps> = ({ size = 'md', label }) => {
  const boxSize =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16'
  const logoSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'

  return (
    <div className="inline-flex flex-col items-center gap-3 select-none">
      <div className={`relative ${boxSize} flex items-center justify-center`}>
        {/* Subtle static track */}
        <svg
          viewBox="0 0 80 80"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
        </svg>

        {/* Rotating Crimson -> Gold gradient orbital ring */}
        <svg
          viewBox="0 0 80 80"
          className="absolute inset-0 w-full h-full animate-orbital-spin"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dr-orbital-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF2E54" />
              <stop offset="55%" stopColor="#F5B841" />
              <stop offset="100%" stopColor="#FF2E54" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="url(#dr-orbital-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="145 90"
          />
        </svg>

        {/* Breathing DiziReels Icon Logo */}
        <div className="animate-logo-breathe">
          <BrandLogo size={logoSize} iconOnly />
        </div>
      </div>

      {label && (
        <span className="text-xs font-medium text-[#94A3B8] tracking-wide">{label}</span>
      )}
    </div>
  )
}

interface PreloaderProps {
  visible: boolean
  onFinish: () => void
}

/** Full-screen cinematic opening preloader */
export const Preloader: React.FC<PreloaderProps> = ({ visible, onFinish }) => {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!visible) {
      setFading(false)
      return
    }
    setFading(false)
    const fadeTimer = window.setTimeout(() => setFading(true), 1050)
    const doneTimer = window.setTimeout(() => onFinish(), 1450)
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(doneTimer)
    }
  }, [visible, onFinish])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#08080C] flex flex-col items-center justify-center transition-all duration-400 ease-out ${
        fading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="status"
      aria-label="DiziReels yükleniyor"
    >
      <div className="flex flex-col items-center gap-6">
        <BrandSpinner size="lg" />

        <div className="flex flex-col items-center gap-2.5">
          <div className="font-display text-lg tracking-tight">
            <span className="font-bold text-[#F8FAFC]">Dizi</span>
            <span className="font-extrabold text-[#FF2E54]">Reels</span>
          </div>
          <div className="w-36 h-[2px] rounded-full bg-[rgba(255,255,255,0.08)] overflow-hidden">
            <div className="h-full w-full bg-gradient-to-r from-[#FF2E54] to-[#F5B841] animate-preloader-bar" />
          </div>
          <span className="text-[11px] font-medium text-[#64748B]">
            DiziReels yükleniyor...
          </span>
        </div>
      </div>
    </div>
  )
}

/** 2px top crimson progress bar on route transitions */
export const RouteProgressBar: React.FC = () => {
  const { pathname } = useLocation()
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(false)

  useEffect(() => {
    setActive(true)
    setProgress(35)
    const t1 = window.setTimeout(() => setProgress(82), 90)
    const t2 = window.setTimeout(() => setProgress(100), 220)
    const t3 = window.setTimeout(() => {
      setActive(false)
      setProgress(0)
    }, 420)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [pathname])

  if (!active) return null

  return (
    <div className="fixed top-0 inset-x-0 z-[90] h-[2px] pointer-events-none">
      <div
        className="h-full bg-[#FF2E54] transition-all duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
