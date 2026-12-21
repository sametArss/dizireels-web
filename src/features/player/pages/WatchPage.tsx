import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Subtitles,
  Maximize2,
  Minimize2,
  Heart,
  Bookmark,
  Share2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Coins,
  Crown,
  Sparkles,
  Check,
  Unlock,
  Keyboard,
  ListVideo,
  X,
  FastForward,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'
import { generateEpisodes, MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { NotFoundPage } from '../../../shared/pages/errors/ErrorPages'
import { BrandSpinner } from '../../../shared/components/ui/Preloader'

const SPEEDS = [0.75, 1, 1.25, 1.5]
const SAMPLE_SUBTITLES = [
  '“Bu sözleşmeyi imzaladığın an geri dönüş olmayacak.”',
  '“Yönetim kurulu 10 dakika içinde toplanıyor, hazır mısın?”',
  '“Benden aldığın her şeyi bugün tek tek geri alacağım.”',
  '“Kameralar kapalı sanıyordun ama o gece her şey kaydedildi.”',
]

export const WatchPage: React.FC = () => {
  const { slug, episode } = useParams<{ slug: string; episode: string }>()
  const navigate = useNavigate()
  const {
    role,
    totalCoins,
    paidCoins,
    bonusCoins,
    favorites,
    toggleFavorite,
    isEpisodeUnlocked,
    unlockEpisodeWithCoins,
    recordWatchProgress,
    showToast,
    searchModalOpen,
  } = useApp()

  const drama = MOCK_DRAMAS.find((d) => d.slug === slug)
  const episodeNumber = Math.max(1, parseInt(episode || '1', 10) || 1)
  const episodes = useMemo(() => (drama ? generateEpisodes(drama) : []), [drama])
  const currentEp = episodes.find((e) => e.number === episodeNumber) || episodes[0]

  const [isPlaying, setIsPlaying] = useState(true)
  const [muted, setMuted] = useState(false)
  const [subtitlesOn, setSubtitlesOn] = useState(true)
  const [speedIndex, setSpeedIndex] = useState(1)
  const [liked, setLiked] = useState(false)
  const [currentSec, setCurrentSec] = useState(14)
  const [paywallError, setPaywallError] = useState<string | null>(null)
  const [rangeIndex, setRangeIndex] = useState(Math.floor((episodeNumber - 1) / 20))
  const [episodeLoading, setEpisodeLoading] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const [mobileEpisodesOpen, setMobileEpisodesOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [hudVisible, setHudVisible] = useState(true)
  const [heartBurst, setHeartBurst] = useState(false)
  const [isHolding2x, setIsHolding2x] = useState(false)
  const [show2xBadge, setShow2xBadge] = useState(false)
  const [swipeHint, setSwipeHint] = useState<'next' | 'prev' | null>(null)

  const playerStageRef = useRef<HTMLDivElement>(null)
  const hudTimerRef = useRef<number | null>(null)
  const lastTapRef = useRef<number>(0)
  const longPressTimerRef = useRef<number | null>(null)
  const badge2xTimerRef = useRef<number | null>(null)
  const longPressTriggeredRef = useRef<boolean>(false)
  const touchStartYRef = useRef<number | null>(null)
  const didSwipeRef = useRef<boolean>(false)

  const unlocked = drama
    ? isEpisodeUnlocked(drama.slug, currentEp.number, drama.freeEpisodes)
    : false

  const resetHudTimer = () => {
    setHudVisible(true)
    if (hudTimerRef.current) {
      window.clearTimeout(hudTimerRef.current)
      hudTimerRef.current = null
    }
    if (isPlaying && unlocked && !mobileEpisodesOpen && !shortcutsOpen) {
      hudTimerRef.current = window.setTimeout(() => {
        setHudVisible(false)
      }, 3500)
    }
  }

  // Auto-hide HUD after 3.5s while playing; keep visible when paused or drawers open
  useEffect(() => {
    if (!unlocked || !isPlaying || mobileEpisodesOpen || shortcutsOpen) {
      setHudVisible(true)
      if (hudTimerRef.current) {
        window.clearTimeout(hudTimerRef.current)
        hudTimerRef.current = null
      }
      return
    }
    hudTimerRef.current = window.setTimeout(() => {
      setHudVisible(false)
    }, 3500)
    return () => {
      if (hudTimerRef.current) window.clearTimeout(hudTimerRef.current)
    }
  }, [isPlaying, unlocked, mobileEpisodesOpen, shortcutsOpen, episodeNumber])

  const clearLongPress = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
    if (badge2xTimerRef.current) {
      window.clearTimeout(badge2xTimerRef.current)
      badge2xTimerRef.current = null
    }
    setIsHolding2x(false)
    setShow2xBadge(false)
  }

  // Safety release if pointer/touch ends outside the player on mobile
  useEffect(() => {
    if (!isHolding2x) return
    const release = () => clearLongPress()
    window.addEventListener('pointerup', release)
    window.addEventListener('touchend', release)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('pointerup', release)
      window.removeEventListener('touchend', release)
      window.removeEventListener('blur', release)
    }
  }, [isHolding2x])

  const handleStagePointerDown = () => {
    if (!unlocked) return
    longPressTriggeredRef.current = false
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true
      setIsHolding2x(true)
      setShow2xBadge(true)
      setIsPlaying(true)
      // Hide badge after 1.4s so it never stays on screen while holding
      badge2xTimerRef.current = window.setTimeout(() => {
        setShow2xBadge(false)
      }, 1400)
    }, 380)
  }

  const handleStagePointerUp = () => {
    clearLongPress()
  }

  const handleStageTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY
    didSwipeRef.current = false
  }

  const handleStageTouchMove = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || !drama) return
    const deltaY = e.touches[0].clientY - touchStartYRef.current
    if (Math.abs(deltaY) > 14) {
      // Cancel long-press if user is swiping
      clearLongPress()
    }
    if (deltaY < -55 && currentEp.number < drama.totalEpisodes) {
      setSwipeHint('next')
    } else if (deltaY > 55 && currentEp.number > 1) {
      setSwipeHint('prev')
    } else {
      setSwipeHint(null)
    }
  }

  const handleStageTouchEnd = (e: React.TouchEvent) => {
    clearLongPress()
    if (touchStartYRef.current !== null && drama) {
      const deltaY = e.changedTouches[0].clientY - touchStartYRef.current
      if (deltaY < -70 && currentEp.number < drama.totalEpisodes) {
        didSwipeRef.current = true
        setSwipeHint(null)
        navigate(`/izle/${drama.slug}/${currentEp.number + 1}`)
      } else if (deltaY > 70 && currentEp.number > 1) {
        didSwipeRef.current = true
        setSwipeHint(null)
        navigate(`/izle/${drama.slug}/${currentEp.number - 1}`)
      } else {
        setSwipeHint(null)
      }
    }
    touchStartYRef.current = null
  }

  const handleStageTap = () => {
    // Ignore click immediately after a long-press 2x release or vertical swipe
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false
      return
    }
    if (didSwipeRef.current) {
      didSwipeRef.current = false
      return
    }

    const now = Date.now()
    if (now - lastTapRef.current < 280) {
      // Double-tap -> Like + Heart burst
      lastTapRef.current = 0
      setLiked(true)
      setHeartBurst(true)
      window.setTimeout(() => setHeartBurst(false), 700)
      resetHudTimer()
      return
    }
    lastTapRef.current = now

    // Single tap: if HUD is hidden, reveal it without pausing; if visible, toggle Play/Pause
    if (!hudVisible) {
      resetHudTimer()
    } else {
      setIsPlaying((p) => !p)
      resetHudTimer()
    }
  }

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false)
      }
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    setCurrentSec(0)
    setPaywallError(null)
    setIsPlaying(unlocked)
    setRangeIndex(Math.floor((episodeNumber - 1) / 20))
    setMobileEpisodesOpen(false)
    if (unlocked) {
      setEpisodeLoading(true)
      const t = window.setTimeout(() => setEpisodeLoading(false), 320)
      return () => window.clearTimeout(t)
    } else {
      setEpisodeLoading(false)
    }
  }, [slug, episodeNumber, unlocked])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (searchModalOpen) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (e.key === 'Escape') {
        setShortcutsOpen(false)
        setMobileEpisodesOpen(false)
        setIsExpanded(false)
        return
      }
      if (!unlocked) return

      if (e.code === 'Space') {
        e.preventDefault()
        setIsPlaying((p) => !p)
      } else if (e.key.toLowerCase() === 'm') {
        setMuted((m) => !m)
      } else if (e.key.toLowerCase() === 'f') {
        handleFullscreen()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [unlocked, searchModalOpen])

  useEffect(() => {
    if (!drama || !unlocked || !isPlaying) return
    const speed = isHolding2x ? 2 : SPEEDS[speedIndex]
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + 1
        if (next >= currentEp.durationSeconds) {
          setIsPlaying(false)
          return currentEp.durationSeconds
        }
        return next
      })
    }, 1000 / speed)
    return () => window.clearInterval(timer)
  }, [drama, unlocked, isPlaying, speedIndex, isHolding2x, currentEp?.durationSeconds])

  useEffect(() => {
    if (!drama || !unlocked || currentSec === 0) return
    if (currentSec % 10 === 0) {
      const pct = Math.min(99, Math.round((currentSec / currentEp.durationSeconds) * 100))
      recordWatchProgress(drama.slug, currentEp.number, pct)
    }
  }, [currentSec, drama, unlocked, currentEp?.number, currentEp?.durationSeconds])

  if (!drama || !currentEp) return <NotFoundPage />

  const isFav = favorites.includes(drama.slug)
  const progressPct = Math.min(100, (currentSec / currentEp.durationSeconds) * 100)
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `0${m}:${sec < 10 ? '0' + sec : sec}`
  }

  const chunkSize = 20
  const chunks = []
  for (let i = 0; i < episodes.length; i += chunkSize) {
    chunks.push(episodes.slice(i, i + chunkSize))
  }
  const activeChunk = chunks[rangeIndex] || episodes

  const handleUnlockWithCoins = () => {
    const res = unlockEpisodeWithCoins(
      drama.slug,
      drama.title,
      currentEp.number,
      currentEp.coinPrice
    )
    if (!res.ok) {
      setPaywallError(res.reason || 'Bölüm açılamadı.')
    } else {
      setPaywallError(null)
      setIsPlaying(true)
    }
  }

  const handleFullscreen = () => {
    const next = !isExpanded
    setIsExpanded(next)

    if (!playerStageRef.current) return
    if (next) {
      if (playerStageRef.current.requestFullscreen && !document.fullscreenElement) {
        playerStageRef.current.requestFullscreen().catch(() => {
          // iOS Safari & WebKit fallback: CSS fixed inset-0 z-[90] handles full-screen seamlessly
        })
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {})
      }
    }
  }

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    showToast('Bölüm bağlantısı kopyalandı.', 'success')
  }

  const subtitleText =
    SAMPLE_SUBTITLES[Math.floor(currentSec / 8) % SAMPLE_SUBTITLES.length]

  const renderEpisodeListItems = () =>
    activeChunk.map((ep) => {
      const isCurrent = ep.number === currentEp.number
      const epUnlocked = isEpisodeUnlocked(drama.slug, ep.number, drama.freeEpisodes)
      return (
        <Link
          key={ep.number}
          to={`/izle/${drama.slug}/${ep.number}`}
          onClick={() => setMobileEpisodesOpen(false)}
          className={`flex items-center justify-between gap-3 px-3.5 py-2.5 min-h-[48px] rounded-xl border transition-colors ${
            isCurrent
              ? 'bg-[#FF2E54]/12 border-[#FF2E54]/45 text-[#F8FAFC]'
              : 'bg-[#171721]/60 hover:bg-[#1F1F2E] border-transparent text-[#94A3B8] hover:text-[#F8FAFC]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${
                isCurrent ? 'bg-[#FF2E54] text-white' : 'bg-[#08080C] text-[#94A3B8]'
              }`}
            >
              {ep.number}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#F8FAFC] truncate">
                {ep.title.replace(`${ep.number}. Bölüm — `, '')}
              </div>
              <div className="text-[11px] text-[#64748B] tabular-nums">{ep.duration}</div>
            </div>
          </div>

          <div className="shrink-0">
            {ep.access === 'free' ? (
              <span className="text-[10px] font-semibold text-[#10B981]">Ücretsiz</span>
            ) : epUnlocked ? (
              <Unlock className="w-3.5 h-3.5 text-[#10B981]" />
            ) : ep.access === 'vip' ? (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F5B841]/15 text-[#F5B841] text-[10px] font-bold">
                <Crown className="w-2.5 h-2.5" />
                VIP
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F5B841] tabular-nums">
                <Lock className="w-3 h-3 text-[#64748B]" />
                {ep.coinPrice}
              </span>
            )}
          </div>
        </Link>
      )
    })

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#08080C] flex flex-col lg:flex-row">
      {/* LEFT / CENTER: Mobile 100dvh Reels Stage | Desktop Centered 9:16 Theater Stage */}
      <div
        ref={playerStageRef}
        className={`${
          isExpanded
            ? 'fixed inset-0 z-[90] h-[100dvh] w-screen bg-black'
            : 'fixed inset-0 z-[45] h-[100dvh] w-full bg-black lg:static lg:z-auto lg:h-auto lg:flex-1 lg:bg-[#050508] lg:px-4 lg:py-6'
        } relative flex flex-col items-center justify-center overflow-hidden`}
      >
        {/* Desktop subtle ambient backdrop */}
        <div
          className="hidden lg:block absolute inset-0 opacity-15 blur-3xl pointer-events-none scale-110"
          style={{
            backgroundImage: `url(${drama.posterUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Desktop Top Theater Bar */}
        <div className="hidden lg:flex relative z-10 w-full max-w-[440px] items-center justify-between mb-3">
          <Link
            to={`/dizi/${drama.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Dizi Detayına Dön
          </Link>
          <span className="text-xs font-semibold text-[#94A3B8] tabular-nums">
            {currentEp.number} / {drama.totalEpisodes}
          </span>
        </div>

        {/* Player Frame Wrapper */}
        <div
          className={`relative z-10 flex items-end gap-4 ${
            isExpanded ? 'w-full h-full justify-center' : 'w-full h-full lg:w-auto lg:h-auto'
          }`}
        >
          <div
            onMouseMove={resetHudTimer}
            className={`relative overflow-hidden bg-[#111118] shadow-2xl select-none ${
              isExpanded
                ? 'w-full h-full lg:w-auto lg:h-[96dvh] lg:aspect-[9/16] lg:rounded-xl'
                : 'w-full h-full lg:w-[390px] lg:h-auto lg:aspect-[9/16] lg:max-h-[calc(100vh-140px)] lg:rounded-2xl lg:border lg:border-[rgba(255,255,255,0.14)]'
            }`}
          >
            {/* Video Visual Canvas */}
            <img
              src={drama.posterUrl}
              alt={currentEp.title}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                unlocked && isPlaying ? 'scale-105' : 'scale-100'
              } ${!unlocked ? 'blur-md brightness-50' : 'brightness-95'}`}
            />

            {/* Vignettes (fade out when HUD hides for pure cinema) */}
            <div
              className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none transition-opacity duration-300 ${
                hudVisible || !unlocked ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className={`absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/95 via-black/65 to-transparent pointer-events-none transition-opacity duration-300 ${
                hudVisible || !unlocked ? 'opacity-100' : 'opacity-25'
              }`}
            />

            {/* Top Overlay inside Player (auto-hides smoothly after 3.5s) */}
            <div
              className={`absolute top-3 left-3 right-3 lg:top-3.5 lg:left-3.5 lg:right-3.5 flex items-center justify-between gap-2 z-10 transition-all duration-300 ${
                hudVisible || !unlocked
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Link
                  to={`/dizi/${drama.slug}`}
                  className="lg:hidden w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white flex items-center justify-center shrink-0"
                  aria-label="Geri dön"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Link>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#FF2E54] uppercase tracking-wider truncate">
                    {drama.title}
                  </div>
                  <div className="text-xs font-semibold text-white truncate">
                    {currentEp.title}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {drama.contentType === 'AiGenerated' && (
                  <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#8B5CF6]/90 text-white">
                    <Sparkles className="w-2.5 h-2.5" />
                    AI
                  </span>
                )}

                {/* Mobile Top-Right Sleek Controls (CC, Speed, Expand) — frees up the right video edge! */}
                {unlocked && (
                  <div className="flex lg:hidden items-center gap-1 bg-black/45 backdrop-blur-md border border-white/12 rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => setSubtitlesOn((s) => !s)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        subtitlesOn ? 'bg-[#FF2E54] text-white' : 'text-white/75'
                      }`}
                      aria-label="Altyazı"
                    >
                      <Subtitles className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
                      className="h-8 px-2 rounded-full text-[11px] font-bold text-white tabular-nums"
                      aria-label="Oynatma hızı"
                    >
                      {SPEEDS[speedIndex]}x
                    </button>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="w-8 h-8 rounded-full text-white flex items-center justify-center"
                      aria-label={isExpanded ? 'Küçült' : 'Tam Ekran Büyüt'}
                    >
                      {isExpanded ? (
                        <Minimize2 className="w-3.5 h-3.5" />
                      ) : (
                        <Maximize2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* UNLOCKED PLAYBACK STATE */}
            {unlocked ? (
              <>
                {episodeLoading && (
                  <div className="absolute inset-0 z-20 bg-[#08080C]/80 backdrop-blur-sm flex items-center justify-center">
                    <BrandSpinner size="sm" label="Bölüm hazırlanıyor..." />
                  </div>
                )}

                {/* Center Play/Pause + Wake HUD + Double-Tap Like + Long-Press 2x + Vertical Swipe */}
                <button
                  type="button"
                  onClick={handleStageTap}
                  onPointerDown={handleStagePointerDown}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={clearLongPress}
                  onPointerLeave={clearLongPress}
                  onTouchStart={handleStageTouchStart}
                  onTouchMove={handleStageTouchMove}
                  onTouchEnd={handleStageTouchEnd}
                  className="absolute inset-0 flex items-center justify-center touch-none"
                  aria-label={hudVisible ? (isPlaying ? 'Duraklat' : 'Oynat') : 'Kontrolleri göster'}
                >
                  {!isPlaying && (
                    <div className="w-16 h-16 rounded-full bg-[#FF2E54]/90 text-white flex items-center justify-center shadow-2xl">
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </div>
                  )}
                </button>

                {/* Brief 1.4s Long-Press 2x Speed Indicator Pill */}
                <AnimatePresence>
                  {show2xBadge && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.92 }}
                      transition={{ duration: 0.16 }}
                      className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#F5B841]/50 text-xs font-bold text-[#F5B841] shadow-xl"
                    >
                      <FastForward className="w-3.5 h-3.5 fill-[#F5B841]" />
                      <span>2x Hızlı Oynatılıyor</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Vertical Swipe Next/Prev Episode Indicator */}
                <AnimatePresence>
                  {swipeHint && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.15 }}
                      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex justify-center"
                    >
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111118]/90 backdrop-blur-md border border-[#FF2E54]/60 text-xs font-bold text-white shadow-2xl">
                        {swipeHint === 'next' ? (
                          <>
                            <ChevronUp className="w-4 h-4 text-[#FF2E54]" />
                            <span>Sonraki Bölüm ({currentEp.number + 1}. Bölüm)</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4 text-[#F5B841]" />
                            <span>Önceki Bölüm ({currentEp.number - 1}. Bölüm)</span>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Double-Tap Heart Burst Animation */}
                <AnimatePresence>
                  {heartBurst && (
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1.25, opacity: 1 }}
                      exit={{ scale: 1.6, opacity: 0 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                    >
                      <Heart className="w-20 h-20 text-[#FF2E54] fill-[#FF2E54] drop-shadow-[0_0_24px_rgba(255,46,84,0.85)]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* MOBILE SLEEK COMPACT SOCIAL GLASS CAPSULE (auto-hides smoothly after 3.5s!) */}
                <div
                  onClick={resetHudTimer}
                  className={`lg:hidden absolute right-3 bottom-32 z-20 flex flex-col items-center gap-3.5 py-3 px-2 rounded-full bg-black/35 backdrop-blur-md border border-white/12 shadow-2xl transition-all duration-300 ${
                    hudVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-4 pointer-events-none'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLiked((l) => !l)
                      showToast(!liked ? 'Bölüm beğenildi.' : 'Beğeni kaldırıldı.', 'info')
                    }}
                    className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                    aria-label="Beğen"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors ${
                        liked ? 'text-[#FF2E54] fill-[#FF2E54]' : 'text-white'
                      }`}
                    />
                    <span className="text-[10px] font-semibold text-white/90 tabular-nums">
                      {liked ? '24.9B' : '24.8B'}
                    </span>
                  </button>

                  <div className="w-4 h-px bg-white/15" />

                  <button
                    type="button"
                    onClick={() => toggleFavorite(drama.slug)}
                    className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                    aria-label={isFav ? 'Listemde' : 'Listeme Ekle'}
                  >
                    {isFav ? (
                      <Check className="w-5 h-5 text-[#F5B841]" />
                    ) : (
                      <Bookmark className="w-5 h-5 text-white" />
                    )}
                    <span className="text-[10px] font-semibold text-white/90">
                      {isFav ? 'Kayıtlı' : 'Listem'}
                    </span>
                  </button>

                  <div className="w-4 h-px bg-white/15" />

                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex flex-col items-center gap-0.5 active:scale-90 transition-transform"
                    aria-label="Paylaş"
                  >
                    <Share2 className="w-5 h-5 text-white" />
                    <span className="text-[10px] font-semibold text-white/90">Paylaş</span>
                  </button>
                </div>

                {/* Turkish Subtitles Preview (lowers gracefully when HUD hides) */}
                {subtitlesOn && (
                  <div
                    className={`absolute left-4 right-4 text-center pointer-events-none z-10 transition-all duration-300 ${
                      hudVisible ? 'bottom-32 lg:bottom-20 right-16 lg:right-4' : 'bottom-6'
                    }`}
                  >
                    <span className="inline-block px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs sm:text-sm font-medium leading-snug backdrop-blur-sm">
                      {subtitleText}
                    </span>
                  </div>
                )}

                {/* Minimal 2px progress line when HUD is hidden */}
                {!hudVisible && (
                  <div className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white/15 z-10 pointer-events-none">
                    <div
                      className="h-full bg-[#FF2E54] transition-all duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                )}

                {/* Bottom Controls & Slim Timeline (auto-hides smoothly after 3.5s) */}
                <div
                  onClick={resetHudTimer}
                  className={`absolute bottom-0 inset-x-0 p-3.5 space-y-2.5 z-10 transition-all duration-300 ${
                    hudVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none'
                  }`}
                  style={{ paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom))' }}
                >
                  {/* Mobile Sleek Episodes Pill + Prev/Next Row */}
                  <div className="flex lg:hidden items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setMobileEpisodesOpen(true)}
                      className="h-9 px-3.5 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <ListVideo className="w-3.5 h-3.5 text-[#FF2E54]" />
                      <span>Bölümler</span>
                      <span className="text-white/60 tabular-nums">
                        {currentEp.number}/{drama.totalEpisodes}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={currentEp.number <= 1}
                        onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number - 1}`)}
                        className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/12 text-white disabled:opacity-35 flex items-center justify-center"
                        aria-label="Önceki bölüm"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={currentEp.number >= drama.totalEpisodes}
                        onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number + 1}`)}
                        className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/12 text-white disabled:opacity-35 flex items-center justify-center"
                        aria-label="Sonraki bölüm"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {/* Slim Progress Bar */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium text-white/80 tabular-nums w-9">
                      {formatTime(currentSec)}
                    </span>
                    <div
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        const ratio = Math.max(
                          0,
                          Math.min(1, (e.clientX - rect.left) / rect.width)
                        )
                        setCurrentSec(Math.round(ratio * currentEp.durationSeconds))
                      }}
                      className="flex-1 h-2 lg:h-1.5 bg-white/20 rounded-full cursor-pointer overflow-hidden"
                    >
                      <div
                        className="h-full bg-[#FF2E54] rounded-full transition-all duration-150"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-white/60 tabular-nums w-9 text-right">
                      {currentEp.duration}
                    </span>
                  </div>

                  {/* Control Buttons Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="w-10 h-10 lg:w-8 lg:h-8 rounded-lg text-white hover:bg-white/15 flex items-center justify-center transition-colors"
                        title={isPlaying ? 'Duraklat' : 'Oynat'}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        className="w-10 h-10 lg:w-8 lg:h-8 rounded-lg text-white hover:bg-white/15 flex items-center justify-center transition-colors"
                        title={muted ? 'Sesi Aç' : 'Sessize Al'}
                      >
                        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubtitlesOn((s) => !s)}
                        className={`hidden lg:flex w-8 h-8 rounded-lg items-center justify-center transition-colors ${
                          subtitlesOn
                            ? 'text-[#FF2E54] bg-white/10'
                            : 'text-white/70 hover:bg-white/15'
                        }`}
                        title="Altyazı"
                      >
                        <Subtitles className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Mobile Play/Mute compact status */}
                    <span className="lg:hidden text-[11px] font-medium text-white/60">
                      {isPlaying ? 'Oynatılıyor' : 'Duraklatıldı'}
                    </span>

                    {/* Desktop Speed + Fullscreen */}
                    <div className="hidden lg:flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
                        className="px-2 py-1 rounded-md text-[11px] font-semibold text-white bg-white/10 hover:bg-white/20 tabular-nums transition-colors"
                        title="Oynatma Hızı"
                      >
                        {SPEEDS[speedIndex]}x
                      </button>
                      <button
                        type="button"
                        onClick={handleFullscreen}
                        className="p-1.5 rounded-lg text-white hover:bg-white/15 transition-colors"
                        title={isExpanded ? 'Tam Ekrandan Çık' : 'Tam Ekran'}
                      >
                        {isExpanded ? (
                          <Minimize2 className="w-4 h-4" />
                        ) : (
                          <Maximize2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* PAYWALL / UNLOCK OVERLAY (Fits cleanly on 375px mobile & desktop) */
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-5 sm:p-6 text-center bg-[#08080C]/85 backdrop-blur-md overflow-y-auto">
                <div className="w-full max-w-xs space-y-4 my-auto">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-[#F5B841]/15 border border-[#F5B841]/35 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-[#F5B841]" />
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5B841]">
                      Kilitli Bölüm
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F8FAFC] mt-1">
                      {currentEp.title}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                      Hikâyeye kesintisiz devam etmek için bu bölümü Coin ile aç veya VIP’ye
                      geçerek tüm sezonun kilidini kaldır.
                    </p>
                  </div>

                  {role !== 'guest' && (
                    <div className="w-full px-3 py-2.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.08)] flex items-center justify-between text-xs gap-2">
                      <span className="text-[#94A3B8] shrink-0">Bakiyen</span>
                      <span className="font-bold text-[#F5B841] tabular-nums text-right">
                        {totalCoins} Coin{' '}
                        <span className="text-[10px] text-[#64748B] font-normal block sm:inline">
                          ({paidCoins} Paid + {bonusCoins} Bonus)
                        </span>
                      </span>
                    </div>
                  )}

                  {paywallError && (
                    <div className="w-full px-3 py-2 rounded-lg bg-[#EF4444]/15 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
                      {paywallError}
                    </div>
                  )}

                  <div className="w-full space-y-2.5">
                    <button
                      type="button"
                      onClick={handleUnlockWithCoins}
                      className="w-full min-h-[44px] rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-lg"
                    >
                      <Coins className="w-4 h-4 text-[#F5B841]" />
                      {currentEp.coinPrice} Coin ile Bu Bölümü Aç
                    </button>

                    <Link
                      to="/magaza"
                      className="w-full min-h-[44px] rounded-xl bg-[#F5B841] hover:bg-[#E5A730] text-[#08080C] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Crown className="w-4 h-4" />
                      VIP’ye Geç (Sınırsız İzle)
                    </Link>

                    <button
                      type="button"
                      onClick={() => setMobileEpisodesOpen(true)}
                      className="lg:hidden w-full min-h-[44px] rounded-xl bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                    >
                      <ListVideo className="w-4 h-4 text-[#FF2E54]" />
                      Tüm Bölümleri Gör
                    </button>

                    {role === 'guest' && (
                      <Link
                        to="/giris"
                        className="block pt-1 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] underline"
                      >
                        Hesabın var mı? Giriş Yap
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Right Floating Action Column */}
          <div className="hidden lg:flex flex-col items-center gap-3 pb-4">
            <button
              type="button"
              onClick={() => {
                setLiked((l) => !l)
                showToast(!liked ? 'Bölüm beğenildi.' : 'Beğeni kaldırıldı.', 'info')
              }}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                liked
                  ? 'bg-[#FF2E54] border-[#FF2E54] text-white'
                  : 'bg-[#171721] border-[rgba(255,255,255,0.1)] text-[#F8FAFC] hover:bg-[#1F1F2E]'
              }`}
              title="Beğen"
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(drama.slug)}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                isFav
                  ? 'bg-[#F8FAFC] border-white text-[#08080C]'
                  : 'bg-[#171721] border-[rgba(255,255,255,0.1)] text-[#F8FAFC] hover:bg-[#1F1F2E]'
              }`}
              title={isFav ? 'Listemde' : 'Listeme Ekle'}
            >
              {isFav ? <Check className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="w-11 h-11 rounded-full bg-[#171721] border border-[rgba(255,255,255,0.1)] text-[#F8FAFC] hover:bg-[#1F1F2E] flex items-center justify-center transition-colors"
              title="Paylaş"
            >
              <Share2 className="w-5 h-5" />
            </button>

            <div className="h-px w-6 bg-[rgba(255,255,255,0.1)] my-1" />

            <button
              type="button"
              disabled={currentEp.number <= 1}
              onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number - 1}`)}
              className="w-10 h-10 rounded-full bg-[#171721] border border-[rgba(255,255,255,0.1)] text-[#F8FAFC] hover:bg-[#1F1F2E] disabled:opacity-30 flex items-center justify-center transition-colors"
              title="Önceki Bölüm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentEp.number >= drama.totalEpisodes}
              onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number + 1}`)}
              className="w-10 h-10 rounded-full bg-[#171721] border border-[rgba(255,255,255,0.1)] text-[#F8FAFC] hover:bg-[#1F1F2E] disabled:opacity-30 flex items-center justify-center transition-colors"
              title="Sonraki Bölüm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Keyboard Shortcuts Hint Bar */}
        <div className="hidden lg:flex relative z-10 mt-3 items-center justify-center">
          <button
            type="button"
            onClick={() => setShortcutsOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111118]/90 hover:bg-[#171721] border border-[rgba(255,255,255,0.08)] text-[11px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <Keyboard className="w-3.5 h-3.5 text-[#FF2E54]" />
            <span>Klavye Kısayolları</span>
          </button>

          {shortcutsOpen && (
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-64 p-3.5 rounded-xl bg-[#111118]/95 backdrop-blur-md border border-[rgba(255,255,255,0.14)] shadow-2xl space-y-2 text-xs z-30">
              <div className="flex items-center justify-between text-[#94A3B8]">
                <span>Oynat / Duraklat</span>
                <kbd className="px-1.5 py-0.5 rounded bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] text-[10px]">
                  Space
                </kbd>
              </div>
              <div className="flex items-center justify-between text-[#94A3B8]">
                <span>Sessize Al / Aç</span>
                <kbd className="px-1.5 py-0.5 rounded bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] text-[10px]">
                  M
                </kbd>
              </div>
              <div className="flex items-center justify-between text-[#94A3B8]">
                <span>Tam Ekran</span>
                <kbd className="px-1.5 py-0.5 rounded bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] text-[10px]">
                  F
                </kbd>
              </div>
              <div className="flex items-center justify-between text-[#94A3B8]">
                <span>Paneli Kapat</span>
                <kbd className="px-1.5 py-0.5 rounded bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] text-[10px]">
                  Esc
                </kbd>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP RIGHT COLUMN: Fixed Episode List & Drama Info Panel */}
      <aside className="hidden lg:flex w-[400px] xl:w-[430px] bg-[#111118] border-l border-[rgba(255,255,255,0.08)] flex-col h-[calc(100vh-4rem)] sticky top-16">
        <div className="p-5 border-b border-[rgba(255,255,255,0.08)] space-y-3">
          <div className="flex items-start gap-3.5">
            <img
              src={drama.posterUrl}
              alt={drama.title}
              className="w-14 aspect-[9/16] rounded-lg object-cover shrink-0 border border-[rgba(255,255,255,0.1)]"
            />
            <div className="min-w-0 flex-1">
              <Link
                to={`/dizi/${drama.slug}`}
                className="font-display font-bold text-base text-[#F8FAFC] hover:text-[#FF2E54] transition-colors line-clamp-1"
              >
                {drama.title}
              </Link>
              <div className="text-xs text-[#94A3B8] mt-1 tabular-nums">
                {drama.totalEpisodes} Bölüm · {drama.ageRating} · ★ {drama.rating}
              </div>
              <p className="text-xs text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">
                {drama.synopsis}
              </p>
            </div>
          </div>

          {chunks.length > 1 && (
            <div className="flex items-center gap-1.5 pt-1">
              {chunks.map((chunk, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRangeIndex(idx)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition-colors ${
                    rangeIndex === idx
                      ? 'bg-[#1F1F2E] text-[#F8FAFC] border-[rgba(255,255,255,0.18)]'
                      : 'bg-[#08080C] text-[#64748B] border-[rgba(255,255,255,0.06)] hover:text-[#94A3B8]'
                  }`}
                >
                  {chunk[0].number}–{chunk[chunk.length - 1].number}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">{renderEpisodeListItems()}</div>

        <div className="p-4 border-t border-[rgba(255,255,255,0.08)] bg-[#08080C]/60 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <Coins className="w-4 h-4 text-[#F5B841]" />
            <span className="text-[#94A3B8]">Bakiye:</span>
            <span className="font-bold text-[#F8FAFC] tabular-nums">
              {role === 'guest' ? '0' : totalCoins} Coin
            </span>
          </div>
          <Link
            to="/magaza"
            className="px-3 py-1.5 rounded-lg bg-[#F5B841]/15 hover:bg-[#F5B841]/25 text-[#F5B841] text-xs font-bold transition-colors"
          >
            Coin Yükle
          </Link>
        </div>
      </aside>

      {/* MOBILE BOTTOM SHEET DRAWER FOR EPISODES (< lg) */}
      <AnimatePresence>
        {mobileEpisodesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-[75] flex flex-col justify-end bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileEpisodesOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="w-full max-h-[80dvh] rounded-t-2xl bg-[#111118] border-t border-[rgba(255,255,255,0.14)] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Grab Handle + Header */}
            <div className="pt-2.5 pb-3 px-4 border-b border-[rgba(255,255,255,0.08)] space-y-3">
              <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-base text-[#F8FAFC]">
                    {drama.title} — Bölümler
                  </h3>
                  <div className="text-xs text-[#94A3B8] tabular-nums">
                    {drama.totalEpisodes} Bölüm · İlk {drama.freeEpisodes} Ücretsiz
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileEpisodesOpen(false)}
                  className="w-9 h-9 rounded-lg bg-[#171721] text-[#94A3B8] flex items-center justify-center"
                  aria-label="Kapat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {chunks.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {chunks.map((chunk, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRangeIndex(idx)}
                      className={`flex-1 h-9 rounded-lg text-xs font-semibold tabular-nums border transition-colors ${
                        rangeIndex === idx
                          ? 'bg-[#FF2E54] text-white border-[#FF2E54]'
                          : 'bg-[#08080C] text-[#94A3B8] border-[rgba(255,255,255,0.08)]'
                      }`}
                    >
                      {chunk[0].number}–{chunk[chunk.length - 1].number}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable Episodes */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {renderEpisodeListItems()}
            </div>

            {/* Wallet Footer */}
            <div
              className="p-4 border-t border-[rgba(255,255,255,0.08)] bg-[#08080C]/80 flex items-center justify-between"
              style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
            >
              <div className="flex items-center gap-2 text-xs">
                <Coins className="w-4 h-4 text-[#F5B841]" />
                <span className="font-bold text-[#F8FAFC] tabular-nums">
                  {role === 'guest' ? '0' : totalCoins} Coin
                </span>
              </div>
              <Link
                to="/magaza"
                onClick={() => setMobileEpisodesOpen(false)}
                className="h-9 px-4 rounded-lg bg-[#F5B841] text-[#08080C] text-xs font-bold inline-flex items-center"
              >
                Coin Yükle / VIP
              </Link>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
