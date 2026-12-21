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

  const playerStageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false)
      }
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const unlocked = drama
    ? isEpisodeUnlocked(drama.slug, currentEp.number, drama.freeEpisodes)
    : false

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
    const speed = SPEEDS[speedIndex]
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
  }, [drama, unlocked, isPlaying, speedIndex, currentEp?.durationSeconds])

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
              } ${!unlocked ? 'blur-md brightness-50' : 'brightness-90'}`}
            />

            {/* Vignettes */}
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/95 via-black/65 to-transparent pointer-events-none" />

            {/* Top Overlay inside Player (Mobile back button + title, Desktop title) */}
            <div className="absolute top-3 left-3 right-3 lg:top-3.5 lg:left-3.5 lg:right-3.5 flex items-center justify-between gap-2 z-10">
              <div className="flex items-center gap-2 min-w-0">
                <Link
                  to={`/dizi/${drama.slug}`}
                  className="lg:hidden w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center shrink-0"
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#8B5CF6]/90 text-white">
                    <Sparkles className="w-2.5 h-2.5" />
                    AI
                  </span>
                )}
                <span className="lg:hidden px-2 py-1 rounded-md bg-black/50 backdrop-blur-md text-[11px] font-semibold text-white tabular-nums">
                  {currentEp.number}/{drama.totalEpisodes}
                </span>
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

                {/* Center Play/Pause Tap Area */}
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="absolute inset-0 flex items-center justify-center"
                  aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
                >
                  {!isPlaying && (
                    <div className="w-16 h-16 rounded-full bg-[#FF2E54]/90 text-white flex items-center justify-center shadow-2xl">
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </div>
                  )}
                </button>

                {/* MOBILE RIGHT-BOTTOM REELS VERTICAL ACTION RAIL (< lg) */}
                <div className="lg:hidden absolute right-3 bottom-24 z-20 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setLiked((l) => !l)
                      showToast(!liked ? 'Bölüm beğenildi.' : 'Beğeni kaldırıldı.', 'info')
                    }}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center ${
                        liked
                          ? 'bg-[#FF2E54] border-[#FF2E54] text-white'
                          : 'bg-black/50 border-white/15 text-white'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
                    </span>
                    <span className="text-[10px] font-semibold text-white drop-shadow">Beğen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(drama.slug)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center ${
                        isFav
                          ? 'bg-white border-white text-[#08080C]'
                          : 'bg-black/50 border-white/15 text-white'
                      }`}
                    >
                      {isFav ? <Check className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                    </span>
                    <span className="text-[10px] font-semibold text-white drop-shadow">Listem</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex flex-col items-center gap-1"
                  >
                    <span className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center">
                      <Share2 className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-semibold text-white drop-shadow">Paylaş</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubtitlesOn((s) => !s)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center ${
                        subtitlesOn
                          ? 'bg-[#FF2E54]/25 border-[#FF2E54] text-white'
                          : 'bg-black/50 border-white/15 text-white/80'
                      }`}
                    >
                      <Subtitles className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-semibold text-white drop-shadow">
                      Altyazı
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white text-xs font-bold tabular-nums flex items-center justify-center">
                      {SPEEDS[speedIndex]}x
                    </span>
                    <span className="text-[10px] font-semibold text-white drop-shadow">Hız</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileEpisodesOpen(true)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span className="w-11 h-11 rounded-full bg-[#FF2E54] border border-[#FF2E54] text-white flex items-center justify-center shadow-lg">
                      <ListVideo className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-bold text-white drop-shadow">Bölümler</span>
                  </button>
                </div>

                {/* Turkish Subtitles Preview */}
                {subtitlesOn && (
                  <div className="absolute bottom-24 lg:bottom-20 left-4 right-16 lg:right-4 text-center pointer-events-none z-10">
                    <span className="inline-block px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs sm:text-sm font-medium leading-snug backdrop-blur-sm">
                      {subtitleText}
                    </span>
                  </div>
                )}

                {/* Bottom Controls & Slim Timeline */}
                <div
                  className="absolute bottom-0 inset-x-0 p-3.5 space-y-2.5 z-10"
                  style={{ paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom))' }}
                >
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

                    {/* Mobile Prev/Next Episode + Fullscreen/Expand Controls */}
                    <div className="flex lg:hidden items-center gap-1.5">
                      <button
                        type="button"
                        disabled={currentEp.number <= 1}
                        onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number - 1}`)}
                        className="h-9 px-2.5 rounded-lg bg-white/10 text-white text-xs font-semibold disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" /> Önceki
                      </button>
                      <button
                        type="button"
                        disabled={currentEp.number >= drama.totalEpisodes}
                        onClick={() => navigate(`/izle/${drama.slug}/${currentEp.number + 1}`)}
                        className="h-9 px-2.5 rounded-lg bg-white/10 text-white text-xs font-semibold disabled:opacity-35 inline-flex items-center gap-1"
                      >
                        Sonraki <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleFullscreen}
                        className="w-9 h-9 rounded-lg bg-white/15 text-white flex items-center justify-center"
                        title={isExpanded ? 'Küçült' : 'Tam Ekran Büyüt'}
                        aria-label={isExpanded ? 'Küçült' : 'Tam Ekran Büyüt'}
                      >
                        {isExpanded ? (
                          <Minimize2 className="w-4 h-4" />
                        ) : (
                          <Maximize2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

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
