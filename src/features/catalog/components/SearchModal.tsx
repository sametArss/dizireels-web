import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  X,
  Clock,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Trash2,
} from 'lucide-react'
import { MOCK_DRAMAS } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'

const RECENT_KEY = 'dizireels_recent_searches'
const POPULAR_TAGS = [
  'Boğazın Varisi',
  'AI Özel',
  'CEO',
  'İntikam',
  'Derin Aksoy',
  'Gerilim',
]

export const SearchModal: React.FC = () => {
  const { searchModalOpen, setSearchModalOpen, setSearchQuery } = useApp()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [localQuery, setLocalQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY)
      return saved ? JSON.parse(saved) : ['Boğazın Varisi', 'Neo-İstanbul']
    } catch {
      return ['Boğazın Varisi', 'Neo-İstanbul']
    }
  })

  // Global Ctrl+K / Cmd+K and Esc shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchModalOpen(!searchModalOpen)
      }
      if (e.key === 'Escape' && searchModalOpen) {
        setSearchModalOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchModalOpen, setSearchModalOpen])

  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 40)
    } else {
      setLocalQuery('')
    }
  }, [searchModalOpen])

  const persistRecent = (term: string) => {
    const clean = term.trim()
    if (!clean) return
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        5
      )
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next))
      } catch {
        // ignore storage quota
      }
      return next
    })
  }

  const clearRecent = () => {
    setRecentSearches([])
    try {
      localStorage.removeItem(RECENT_KEY)
    } catch {
      // ignore
    }
  }

  const results = useMemo(() => {
    const q = localQuery.trim().toLowerCase()
    if (!q) return []
    return MOCK_DRAMAS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.categories.some((c) => c.toLowerCase().includes(q)) ||
        d.cast.some((c) => c.name.toLowerCase().includes(q))
    ).slice(0, 6)
  }, [localQuery])

  const goToCatalogSearch = (term: string) => {
    const clean = term.trim()
    if (clean) persistRecent(clean)
    setSearchQuery(clean)
    setSearchModalOpen(false)
    navigate(`/kesfet${clean ? `?q=${encodeURIComponent(clean)}` : ''}`)
  }

  return (
    <AnimatePresence>
      {searchModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-start justify-center pt-[10vh] px-4 bg-black/75 backdrop-blur-md"
          onClick={() => setSearchModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', damping: 26, stiffness: 360 }}
            className="w-full max-w-2xl rounded-2xl bg-[#111118]/95 border border-[rgba(255,255,255,0.14)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Search Input Header */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            goToCatalogSearch(localQuery)
          }}
          className="relative flex items-center border-b border-[rgba(255,255,255,0.08)] px-4"
        >
          <Search className="w-5 h-5 text-[#FF2E54] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Dizi, oyuncu veya tür ara... (Örn: Boğazın Varisi, Derin Aksoy)"
            className="w-full h-14 px-3.5 bg-transparent text-sm sm:text-base text-[#F8FAFC] placeholder:text-[#64748B] outline-none"
          />
          {localQuery && (
            <button
              type="button"
              onClick={() => setLocalQuery('')}
              className="p-1.5 text-[#64748B] hover:text-[#F8FAFC]"
              aria-label="Temizle"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchModalOpen(false)}
            className="ml-2 px-2 py-1 rounded-md text-[11px] font-medium text-[#64748B] bg-[#171721] border border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]"
          >
            ESC
          </button>
        </form>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
          {localQuery.trim().length > 0 ? (
            results.length > 0 ? (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Eşleşen Diziler &amp; Oyuncular ({results.length})
                </div>
                <div className="divide-y divide-[rgba(255,255,255,0.06)] rounded-xl bg-[#08080C]/50 border border-[rgba(255,255,255,0.06)] overflow-hidden">
                  {results.map((drama) => (
                    <button
                      key={drama.id}
                      type="button"
                      onClick={() => {
                        persistRecent(drama.title)
                        setSearchModalOpen(false)
                        navigate(`/dizi/${drama.slug}`)
                      }}
                      className="w-full flex items-center gap-3.5 p-3 hover:bg-[#1F1F2E] transition-colors text-left"
                    >
                      <img
                        src={drama.posterUrl}
                        alt={drama.title}
                        className="w-10 h-14 rounded-md object-cover bg-[#171721] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-1.5 truncate">
                          {drama.title}
                          {drama.contentType === 'AiGenerated' && (
                            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-[#94A3B8] truncate mt-0.5">
                          {drama.categories.join(' · ')} · {drama.totalEpisodes} Bölüm
                        </div>
                        <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                          Oyuncular: {drama.cast.map((c) => c.name).join(', ')}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goToCatalogSearch(localQuery)}
                  className="w-full py-2.5 text-xs font-semibold text-[#FF2E54] hover:underline text-center"
                >
                  &ldquo;{localQuery}&rdquo; için katalogda tüm sonuçları göster
                </button>
              </div>
            ) : (
              <div className="py-10 text-center space-y-2">
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  &ldquo;{localQuery}&rdquo; için sonuç bulunamadı
                </div>
                <p className="text-xs text-[#64748B]">
                  Farklı bir dizi adı, oyuncu veya kategori deneyebilirsiniz.
                </p>
              </div>
            )
          ) : (
            <>
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      <Clock className="w-3.5 h-3.5" />
                      Son Aramalarım
                    </span>
                    <button
                      type="button"
                      onClick={clearRecent}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#EF4444] transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      Temizle
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setLocalQuery(term)}
                        className="px-3 py-1.5 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] text-xs font-medium text-[#F8FAFC] transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#FF2E54]" />
                  Popüler Aramalar
                </div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setLocalQuery(tag)}
                      className="px-3 py-1.5 rounded-lg bg-[#08080C] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.1)] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      # {tag}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
