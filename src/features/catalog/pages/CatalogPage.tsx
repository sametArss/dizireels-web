import React, { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react'
import {
  AccessModel,
  CATEGORIES,
  ContentType,
  DramaCategory,
  MOCK_DRAMAS,
} from '../data/mockDramas'
import { DramaCard } from '../components/DramaCard'
import { CatalogGridSkeleton, EmptyState } from '../../../shared/components/ui/Skeletons'
import { useApp } from '../../../shared/context/AppContext'

type SortKey = 'popular' | 'rating' | 'newest' | 'episodes'

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { skeletonPreview } = useApp()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState<'Tümü' | DramaCategory>(
    (searchParams.get('category') as DramaCategory) || 'Tümü'
  )
  const [contentType, setContentType] = useState<'Tümü' | ContentType>(
    (searchParams.get('type') as ContentType) || 'Tümü'
  )
  const [access, setAccess] = useState<'Tümü' | AccessModel>('Tümü')
  const [sortBy, setSortBy] = useState<SortKey>('popular')

  useEffect(() => {
    const qParam = searchParams.get('q')
    if (qParam !== null) setQuery(qParam)
    const typeParam = searchParams.get('type') as ContentType | null
    if (typeParam) setContentType(typeParam)
    const catParam = searchParams.get('category') as DramaCategory | null
    if (catParam) setCategory(catParam)
  }, [searchParams])

  const resetFilters = () => {
    setQuery('')
    setCategory('Tümü')
    setContentType('Tümü')
    setAccess('Tümü')
    setSortBy('popular')
    setSearchParams({})
  }

  const hasActiveFilters =
    query.trim() !== '' || category !== 'Tümü' || contentType !== 'Tümü' || access !== 'Tümü'

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = MOCK_DRAMAS.filter((d) => {
      if (q) {
        const matchTitle = d.title.toLowerCase().includes(q)
        const matchSynopsis = d.synopsis.toLowerCase().includes(q)
        const matchCast = d.cast.some((c) => c.name.toLowerCase().includes(q))
        const matchCat = d.categories.some((c) => c.toLowerCase().includes(q))
        if (!matchTitle && !matchSynopsis && !matchCast && !matchCat) return false
      }
      if (category !== 'Tümü' && !d.categories.includes(category)) return false
      if (contentType !== 'Tümü' && d.contentType !== contentType) return false
      if (access !== 'Tümü' && d.accessModel !== access) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.viewsNumeric - a.viewsNumeric
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return b.year - a.year
      return b.totalEpisodes - a.totalEpisodes
    })
  }, [query, category, contentType, access, sortBy])

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
            Katalog &amp; Gelişmiş Arama
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Tür, içerik kaynağı ve erişim modeline göre dikey kısa dizileri keşfet.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Başlık, oyuncu veya konu..."
              className="w-full h-11 pl-10 pr-8 rounded-lg bg-[#111118] border border-[rgba(255,255,255,0.08)] focus:border-[rgba(255,255,255,0.22)] text-sm text-[#F8FAFC] placeholder:text-[#64748B] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F8FAFC]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="h-11 px-3 rounded-lg bg-[#111118] border border-[rgba(255,255,255,0.08)] text-sm text-[#F8FAFC] outline-none focus:border-[rgba(255,255,255,0.22)]"
            aria-label="Sıralama"
          >
            <option value="popular">En Popüler</option>
            <option value="rating">En Yüksek Puan</option>
            <option value="newest">En Yeni</option>
            <option value="episodes">En Çok Bölüm</option>
          </select>
        </div>
      </div>

      {/* Filter Panel */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF2E54]" />
            Filtreler
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#FF2E54] hover:underline"
            >
              Tüm Filtreleri Sıfırla
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Tür */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#64748B]">Tür</div>
            <div className="flex flex-wrap gap-1.5">
              {(['Tümü', ...CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    category === cat
                      ? 'bg-[#F8FAFC] text-[#08080C] border-[#F8FAFC] font-semibold'
                      : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* İçerik Tipi */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#64748B]">İçerik Tipi</div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'Tümü', label: 'Tümü' },
                  { id: 'Original', label: 'Original' },
                  { id: 'Lisanslı', label: 'Lisanslı' },
                  { id: 'AiGenerated', label: 'AI Üretimi' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setContentType(item.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    contentType === item.id
                      ? item.id === 'AiGenerated'
                        ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                        : 'bg-[#F8FAFC] text-[#08080C] border-[#F8FAFC] font-semibold'
                      : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.id === 'AiGenerated' && <Sparkles className="w-3 h-3" />}
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Erişim */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#64748B]">Erişim Modeli</div>
            <div className="flex flex-wrap gap-1.5">
              {(['Tümü', 'Ücretsiz', 'Coin', 'VIP'] as const).map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => setAccess(acc)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    access === acc
                      ? acc === 'VIP'
                        ? 'bg-[#F5B841] text-[#08080C] border-[#F5B841] font-semibold'
                        : 'bg-[#F8FAFC] text-[#08080C] border-[#F8FAFC] font-semibold'
                      : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]'
                  }`}
                >
                  {acc}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between text-xs text-[#94A3B8]">
        <span className="tabular-nums">
          Toplam <strong className="text-[#F8FAFC]">{results.length}</strong> dizi listeleniyor
        </span>
      </div>

      {/* Grid or Empty State or Skeleton */}
      {skeletonPreview ? (
        <CatalogGridSkeleton count={10} />
      ) : results.length === 0 ? (
        <EmptyState
          title="Aradığın kriterlere uygun dizi bulunamadı"
          description="Farklı bir anahtar kelime deneyebilir veya aktif filtreleri sıfırlayarak tüm DiziReels kataloğuna göz atabilirsin."
          actionLabel="Filtreleri Sıfırla"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {results.map((drama) => (
            <DramaCard key={drama.id} drama={drama} />
          ))}
        </div>
      )}
    </div>
  )
}
