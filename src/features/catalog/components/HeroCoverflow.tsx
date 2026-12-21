import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Play,
  Plus,
  Check,
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
  Crown,
  Eye,
} from 'lucide-react'
import { Drama } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'

interface HeroCoverflowProps {
  dramas: Drama[]
}

const STAGE_AURAS = [
  { glow: '#FF2E54', warm: '#F59E0B' },
  { glow: '#FB7185', warm: '#F5B841' },
  { glow: '#8B5CF6', warm: '#EC4899' },
  { glow: '#E11D48', warm: '#FB923C' },
  { glow: '#F59E0B', warm: '#FF2E54' },
  { glow: '#EC4899', warm: '#F5B841' },
  { glow: '#A855F7', warm: '#F43F5E' },
  { glow: '#F5B841', warm: '#FF2E54' },
  { glow: '#C084FC', warm: '#FB7185' },
  { glow: '#F43F5E', warm: '#F59E0B' },
]

export const HeroCoverflow: React.FC<HeroCoverflowProps> = ({ dramas }) => {
  const { favorites, toggleFavorite } = useApp()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const count = dramas.length
  const activeDrama = dramas[activeIndex]
  const aura = STAGE_AURAS[activeIndex % STAGE_AURAS.length]
  const isFav = favorites.includes(activeDrama.slug)

  useEffect(() => {
    if (paused || count <= 1) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [paused, count])

  const step = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + count) % count)
  }

  /** Compute shortest signed circular offset in [-floor(count/2), floor(count/2)] */
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX)
    setPaused(true)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX
      if (Math.abs(delta) > 40) {
        step(delta < 0 ? 1 : -1)
      }
    }
    setTouchStartX(null)
    setPaused(false)
  }

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative -mt-16 pt-20 pb-8 sm:pt-24 sm:pb-10 overflow-hidden bg-[#0A080E] select-none"
    >
      {/* 1. Blurred Atmospheric Stage Backdrop from Active Drama */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`stage-bg-${activeDrama.id}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.34, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={activeDrama.backdropUrl}
            alt=""
            className="w-full h-full object-cover blur-[10px]"
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Warm Overhead Theater Spotlight Cone + Dynamic Morphing Aura */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[540px] sm:w-[760px] h-[420px] pointer-events-none opacity-60"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(255,244,224,0.22) 172deg, rgba(255,244,224,0.34) 180deg, rgba(255,244,224,0.22) 188deg, transparent 218deg)',
          filter: 'blur(18px)',
        }}
      />

      <motion.div
        animate={{ backgroundColor: aura.glow }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="absolute -top-20 left-[12%] w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full blur-[135px] opacity-30 pointer-events-none"
      />
      <motion.div
        animate={{ backgroundColor: aura.warm }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="absolute top-12 right-[10%] w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full blur-[135px] opacity-25 pointer-events-none"
      />

      {/* Side & Bottom Warm Theater Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080C] via-transparent to-[#08080C] opacity-85 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/20 to-[#08080C]/70 pointer-events-none" />

      {/* 3. 3D PERSPECTIVE COVERFLOW STAGE */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative h-[340px] sm:h-[410px] lg:h-[450px] flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={() => step(-1)}
            className="absolute left-1 sm:left-4 lg:left-10 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/55 hover:bg-[#FF2E54] backdrop-blur-md border border-white/20 hover:border-[#FF2E54] text-white flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105"
            aria-label="Önceki dizi"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            className="absolute right-1 sm:right-4 lg:right-10 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/55 hover:bg-[#FF2E54] backdrop-blur-md border border-white/20 hover:border-[#FF2E54] text-white flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105"
            aria-label="Sonraki dizi"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* 3D Poster Cards */}
          {dramas.map((drama, idx) => {
            const offset = getOffset(idx)
            const abs = Math.abs(offset)

            // Only render center + 2 on each side (5 visible cards on desktop)
            if (abs > 2) return null

            const isCenter = offset === 0

            // Responsive horizontal spacing via CSS clamp / percentage feel
            const xPercent =
              offset === 0
                ? 0
                : offset === 1
                ? 88
                : offset === -1
                ? -88
                : offset === 2
                ? 162
                : -162

            const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.7
            const rotateY = offset === 0 ? 0 : offset > 0 ? -14 : 14
            const opacity = isCenter ? 1 : abs === 1 ? 0.8 : 0.45
            const zIndex = 30 - abs * 10

            return (
              <motion.div
                key={drama.id}
                initial={false}
                animate={{
                  x: `${xPercent}%`,
                  scale,
                  rotateY,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 26,
                  mass: 0.9,
                }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx)
                }}
                className={`absolute w-[195px] sm:w-[235px] lg:w-[258px] aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer ${
                  abs === 2 ? 'hidden lg:block' : ''
                } ${
                  isCenter
                    ? 'border-2 border-white/30 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.95)]'
                    : 'border border-white/10 shadow-2xl'
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: isCenter
                    ? `0 25px 65px -12px rgba(0,0,0,0.9), 0 0 42px -8px ${aura.glow}55`
                    : undefined,
                }}
              >
                <img
                  src={drama.posterUrl}
                  alt={drama.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isCenter ? 'brightness-100' : 'brightness-75 hover:brightness-90'
                  }`}
                />

                {/* Bottom Gradient inside Poster */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/20 to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    {drama.contentType === 'AiGenerated' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#8B5CF6] text-white shadow">
                        <Sparkles className="w-2.5 h-2.5" />
                        AI
                      </span>
                    ) : drama.accessModel === 'VIP' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F5B841] text-[#08080C] shadow">
                        <Crown className="w-2.5 h-2.5" />
                        VIP
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FF2E54] text-white shadow">
                        ORIGINAL
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-black/65 backdrop-blur-sm text-white tabular-nums">
                    <Eye className="w-2.5 h-2.5 text-[#F5B841]" />
                    {drama.views}
                  </span>
                </div>

                {/* Center Play Overlay on Active Poster */}
                {isCenter && (
                  <Link
                    to={`/izle/${drama.slug}/1`}
                    className="group absolute inset-0 flex items-center justify-center"
                    aria-label={`${drama.title} 1. Bölümü İzle`}
                  >
                    <span className="w-14 h-14 rounded-full bg-gradient-to-r from-[#FF2E54] to-[#F59E0B] text-white flex items-center justify-center shadow-[0_0_32px_rgba(255,46,84,0.75)] opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </span>
                  </Link>
                )}

                {/* Poster Title Caption */}
                <div className="absolute bottom-3 inset-x-3 text-center pointer-events-none">
                  <div
                    className={`font-display font-extrabold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] line-clamp-2 ${
                      isCenter ? 'text-lg sm:text-xl text-white' : 'text-sm text-white/85'
                    }`}
                  >
                    {drama.title}
                  </div>
                  <div className="text-[11px] text-[#E2E8F0]/80 mt-0.5 tabular-nums">
                    {drama.categories[0]} · {drama.totalEpisodes} Bölüm
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* 4. ACTIVE DRAMA SPOTLIGHT INFO & ACTION BAR (FlickReels Clarity + NetShort Stage) */}
        <div className="mt-5 sm:mt-6 max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${activeDrama.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-bold text-[#F5B841] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F5B841]" />
                  {activeDrama.rating}
                </span>
                <span className="text-white/25">•</span>
                <span className="text-[#E2E8F0] font-medium tabular-nums">
                  {activeDrama.totalEpisodes} Bölüm (İlk {activeDrama.freeEpisodes} Ücretsiz)
                </span>
                <span className="text-white/25">•</span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[#F8FAFC] font-semibold">
                  {activeDrama.ageRating}
                </span>
                {activeDrama.categories.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/10 text-[#CBD5E1]"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#CBD5E1] line-clamp-2 max-w-xl mx-auto leading-relaxed">
                {activeDrama.tagline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <Link
                  to={`/izle/${activeDrama.slug}/1`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 rounded-full bg-gradient-to-r from-[#FF2E54] via-[#F43F5E] to-[#F59E0B] hover:brightness-110 text-white text-sm font-bold transition-all shadow-[0_10px_28px_-6px_rgba(255,46,84,0.65)]"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Hemen İzle
                </Link>

                <button
                  type="button"
                  onClick={() => toggleFavorite(activeDrama.slug)}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full text-sm font-semibold border transition-all ${
                    isFav
                      ? 'bg-[#F8FAFC] text-[#08080C] border-white'
                      : 'bg-white/10 hover:bg-white/15 text-[#F8FAFC] border-white/15 backdrop-blur-md'
                  }`}
                >
                  {isFav ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {isFav ? 'Listemde' : 'Listem'}
                </button>

                <Link
                  to={`/dizi/${activeDrama.slug}`}
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-full bg-white/[0.06] hover:bg-white/12 border border-white/10 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  Detaylar
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 5. LUMINOUS CURVED STAGE ARC & 10-DRAMA INTERACTIVE DOTS */}
        <div className="relative mt-7 sm:mt-8 max-w-3xl mx-auto">
          {/* Subtle Glowing Curved Stage Line */}
          <svg
            viewBox="0 0 800 32"
            className="w-full h-7 pointer-events-none opacity-70"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="stage-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="25%" stopColor="rgba(255,46,84,0.45)" />
                <stop offset="50%" stopColor="rgba(245,184,65,0.9)" />
                <stop offset="75%" stopColor="rgba(255,46,84,0.45)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            <path
              d="M 10 4 Q 400 34 790 4"
              fill="none"
              stroke="url(#stage-arc-grad)"
              strokeWidth="1.6"
            />
          </svg>

          {/* 10 Clickable Drama Indicators */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 -mt-4 relative z-10">
            {dramas.map((d, idx) => {
              const active = idx === activeIndex
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  title={d.title}
                  aria-label={`${d.title} dizisine geç`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-gradient-to-r from-[#FF2E54] to-[#F5B841] shadow-[0_0_12px_rgba(255,46,84,0.85)]'
                      : 'w-2.5 bg-white/25 hover:bg-white/60'
                  }`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
