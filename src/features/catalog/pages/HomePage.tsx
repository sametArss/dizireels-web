import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Play,
  Plus,
  Check,
  Sparkles,
  Crown,
  ChevronRight,
  Star,
  Clock,
} from 'lucide-react'
import { CATEGORIES, DramaCategory, MOCK_DRAMAS } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { DramaCard } from '../components/DramaCard'
import { CatalogGridSkeleton, HeroSkeleton } from '../../../shared/components/ui/Skeletons'

export const HomePage: React.FC = () => {
  const {
    role,
    favorites,
    toggleFavorite,
    watchHistory,
    skeletonPreview,
  } = useApp()

  const heroDramas = [MOCK_DRAMAS[0], MOCK_DRAMAS[2], MOCK_DRAMAS[7]]
  const [heroIndex, setHeroIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | DramaCategory>('Tümü')

  const heroDrama = heroDramas[heroIndex]
  const isHeroFav = favorites.includes(heroDrama.slug)

  const filteredDramas =
    selectedCategory === 'Tümü'
      ? MOCK_DRAMAS
      : MOCK_DRAMAS.filter((d) => d.categories.includes(selectedCategory))

  const trendingDramas = MOCK_DRAMAS.filter((d) => d.categories.includes('Trendler')).slice(0, 5)
  const aiDramas = MOCK_DRAMAS.filter((d) => d.contentType === 'AiGenerated')

  const continueWatchingItems = watchHistory
    .map((item) => {
      const drama = MOCK_DRAMAS.find((d) => d.slug === item.slug)
      return drama ? { ...item, drama } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
      {/* 1. Cinematic Hero Banner */}
      {skeletonPreview ? (
        <HeroSkeleton />
      ) : (
        <section className="relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#111118] min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] flex items-end">
          <img
            src={heroDrama.backdropUrl}
            alt={heroDrama.title}
            className="absolute inset-0 w-full h-full object-cover opacity-65 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080C] via-[#08080C]/75 to-transparent" />

          <div className="relative z-10 w-full p-5 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <div className="max-w-2xl space-y-3 sm:space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {heroDrama.contentType === 'AiGenerated' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/40">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Üretimi
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-bold tracking-wide bg-[#FF2E54]/15 text-[#FF2E54] border border-[#FF2E54]/30">
                    DİZİREELS ORIGINAL
                  </span>
                )}
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-[#171721]/90 text-[#F8FAFC] border border-[rgba(255,255,255,0.12)]">
                  {heroDrama.ageRating}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F5B841] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F5B841]" />
                  {heroDrama.rating}
                </span>
                <span className="text-xs text-[#94A3B8] tabular-nums">
                  {heroDrama.totalEpisodes} Bölüm · {heroDrama.episodeDurationAvg}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#F8FAFC] leading-[1.12]">
                {heroDrama.title}
              </h1>

              <p className="text-xs sm:text-base text-[#94A3B8] leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-3">
                {heroDrama.synopsis}
              </p>

              {/* CTA Buttons (44px+ mobile touch targets) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <Link
                  to={`/izle/${heroDrama.slug}/1`}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] h-12 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#FF2E54]/15"
                >
                  <Play className="w-4 h-4 fill-white" />
                  1. Bölümü İzle
                </Link>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(heroDrama.slug)}
                    className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] h-12 px-5 rounded-xl text-sm font-semibold border transition-colors ${
                      isHeroFav
                        ? 'bg-[#F8FAFC] text-[#08080C] border-white'
                        : 'bg-[#171721]/80 hover:bg-[#1F1F2E] text-[#F8FAFC] border-[rgba(255,255,255,0.14)] backdrop-blur-md'
                    }`}
                  >
                    {isHeroFav ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {isHeroFav ? 'Listemde' : 'Listeme Ekle'}
                  </button>

                  <Link
                    to={`/dizi/${heroDrama.slug}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] h-12 px-4 rounded-xl bg-[#111118]/70 sm:bg-transparent border border-[rgba(255,255,255,0.1)] sm:border-transparent text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    Detaylar
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Mini Poster Selector for Featured Dramas */}
            <div className="flex items-center gap-2.5 shrink-0">
              {heroDramas.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setHeroIndex(idx)}
                  className={`group relative w-14 sm:w-20 aspect-[9/16] rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    idx === heroIndex
                      ? 'border-[#FF2E54] scale-105 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                  title={d.title}
                >
                  <img
                    src={d.posterUrl}
                    alt={d.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. Continue Watching Rail */}
      {role !== 'guest' && continueWatchingItems.length > 0 && !skeletonPreview && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#FF2E54]" />
              Kaldığın Yerden Devam Et
            </h2>
            <Link
              to="/profil?tab=history"
              className="text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1 transition-colors"
            >
              Tüm Geçmiş <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 sm:pb-0">
            {continueWatchingItems.slice(0, 4).map(({ drama, episode, progressPercent }) => (
              <Link
                key={drama.id}
                to={`/izle/${drama.slug}/${episode}`}
                className="group min-w-[260px] sm:min-w-0 snap-start flex items-center gap-3.5 p-3 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-all duration-200"
              >
                <div className="relative w-16 aspect-[9/16] rounded-lg overflow-hidden shrink-0 bg-[#111118]">
                  <img
                    src={drama.posterUrl}
                    alt={drama.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <div className="font-display font-bold text-sm text-[#F8FAFC] truncate">
                      {drama.title}
                    </div>
                    <div className="text-xs text-[#94A3B8] tabular-nums mt-0.5">
                      {episode}. Bölüm · %{progressPercent} izlendi
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#08080C] overflow-hidden">
                    <div
                      className="h-full bg-[#FF2E54] rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. Category Filter + 9:16 Poster Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(['Tümü', ...CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors border ${
                    active
                      ? 'bg-[#F8FAFC] text-[#08080C] border-[#F8FAFC] font-semibold'
                      : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
                  }`}
                >
                  {cat === 'AI Özel' && (
                    <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[#8B5CF6]" />
                  )}
                  {cat}
                </button>
              )
            })}
          </div>

          <Link
            to="/kesfet"
            className="text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1 shrink-0"
          >
            Gelişmiş Filtreleme <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {skeletonPreview ? (
          <CatalogGridSkeleton count={10} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
            {filteredDramas.map((drama) => (
              <DramaCard key={drama.id} drama={drama} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Top 5 Trending Strip */}
      {!skeletonPreview && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
                Türkiye’de Bugün İlk 5
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Son 24 saatte en çok bölüm açılan kısa diziler
              </p>
            </div>
            <Link
              to="/kesfet?category=Trendler"
              className="text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1"
            >
              Tümünü Gör <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {trendingDramas.map((drama, i) => (
              <DramaCard key={drama.id} drama={drama} rank={i + 1} />
            ))}
          </div>
        </section>
      )}

      {/* 5. AI Özel & VIP Showcase Banner */}
      {!skeletonPreview && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* AI Özel Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111118] border border-[rgba(139,92,246,0.28)] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
                <Sparkles className="w-3.5 h-3.5" />
                DiziReels AI Studio
              </span>
              <h3 className="font-display font-bold text-2xl text-[#F8FAFC]">
                Yapay Zeka ile Üretilen Yeni Nesil Evrenler
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Şeffaf <span className="text-[#C4B5FD] font-medium">AI Üretimi</span> etiketiyle
                işaretlenen bilimkurgu ve psikolojik gerilim serilerini keşfet.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="flex -space-x-2">
                {aiDramas.map((d) => (
                  <img
                    key={d.id}
                    src={d.posterUrl}
                    alt={d.title}
                    className="w-10 h-14 object-cover rounded-md border-2 border-[#111118]"
                  />
                ))}
              </div>
              <Link
                to="/kesfet?type=AiGenerated"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors"
              >
                AI Kataloğunu İncele
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* VIP Banner Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111118] border border-[rgba(245,184,65,0.28)] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                <Crown className="w-3.5 h-3.5" />
                DİZİREELS VIP
              </span>
              <h3 className="font-display font-bold text-2xl text-[#F8FAFC]">
                Tüm Kilitli Bölümleri Sınırsız ve Reklamsız İzle
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Coin beklemeden 60 bölümlük sezonları tek nefeste bitir, her ay hediye Bonus Coin
                kazan.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="text-sm text-[#94A3B8]">
                Yıllık planda aylık{' '}
                <span className="text-[#F5B841] font-bold tabular-nums">₺124,99</span>’dan başlayan
                fiyatlarla
              </div>
              <Link
                to="/magaza"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#F5B841] hover:bg-[#E5A730] text-[#08080C] text-sm font-bold transition-colors shrink-0"
              >
                VIP’yi Keşfet
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
