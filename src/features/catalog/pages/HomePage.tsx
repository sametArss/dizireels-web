import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Play,
  Check,
  Sparkles,
  Crown,
  ChevronRight,
  ChevronLeft,
  Clock,
  Gift,
  Flame,
  Coins,
} from 'lucide-react'
import { CATEGORIES, DramaCategory, MOCK_DRAMAS } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { DramaCard } from '../components/DramaCard'
import { HeroCoverflow } from '../components/HeroCoverflow'
import { CatalogGridSkeleton, HeroSkeleton } from '../../../shared/components/ui/Skeletons'

export const HomePage: React.FC = () => {
  const {
    role,
    watchHistory,
    skeletonPreview,
    dailyBonusClaimed,
    claimDailyBonus,
  } = useApp()

  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | DramaCategory>('Tümü')
  const trendingRailRef = useRef<HTMLDivElement>(null)

  const filteredDramas =
    selectedCategory === 'Tümü'
      ? MOCK_DRAMAS
      : MOCK_DRAMAS.filter((d) => d.categories.includes(selectedCategory))

  const trendingDramas = MOCK_DRAMAS.filter((d) => d.categories.includes('Trendler')).slice(0, 6)
  const spotlightDrama = MOCK_DRAMAS[2]
  const aiDramas = MOCK_DRAMAS.filter((d) => d.contentType === 'AiGenerated')

  const continueWatchingItems = watchHistory
    .map((item) => {
      const drama = MOCK_DRAMAS.find((d) => d.slug === item.slug)
      return drama ? { ...item, drama } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const scrollTrending = (dir: 'left' | 'right') => {
    if (!trendingRailRef.current) return
    trendingRailRef.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      {/* 1. 3D CINEMA STAGE COVERFLOW HERO (All 10 Dramas, Mobile / Tablet / Desktop) */}
      {skeletonPreview ? (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <HeroSkeleton />
        </div>
      ) : (
        <HeroCoverflow dramas={MOCK_DRAMAS} />
      )}

      {/* MAIN PAGE CONTENT SECTIONS */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12 sm:space-y-14">
        {/* 2. Daily Check-in Bonus Coin Bar */}
        {!skeletonPreview && (
          <section className="relative overflow-hidden rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-[#1D1524] via-[#211722] to-[#231914] border border-[rgba(245,184,65,0.32)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F5B841] to-[#EA580C] text-[#08080C] flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(245,184,65,0.4)]">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-bold text-sm sm:text-base text-[#F8FAFC]">
                    Günlük Giriş Ödülü
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                    +15 Bonus Coin
                  </span>
                </div>
                <p className="text-xs text-[#CBD5E1] mt-0.5">
                  Her gün DiziReels’e uğra, ücretsiz Bonus Coin topla ve kilitli bölümleri anında aç.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={claimDailyBonus}
              disabled={dailyBonusClaimed}
              className={`min-h-[44px] px-5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all shrink-0 ${
                dailyBonusClaimed
                  ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/35 cursor-default'
                  : 'bg-gradient-to-r from-[#F5B841] to-[#FBBF24] hover:brightness-110 text-[#08080C] shadow-[0_6px_20px_-4px_rgba(245,184,65,0.45)]'
              }`}
            >
              {dailyBonusClaimed ? (
                <>
                  <Check className="w-4 h-4" />
                  Bugünkü Ödül Alındı
                </>
              ) : (
                <>
                  <Coins className="w-4 h-4" />
                  +15 Coin’i Hemen Al
                </>
              )}
            </button>
          </section>
        )}

        {/* 3. Continue Watching Rail */}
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
                  className="group min-w-[260px] sm:min-w-0 snap-start flex items-center gap-3.5 p-3 rounded-xl specular-card bg-[#171721]/90 hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.09)] hover:border-[#FF2E54]/45 transition-all duration-200"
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
                        className="h-full bg-gradient-to-r from-[#FF2E54] to-[#F5B841] rounded-full"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 4. Horizontal Carousel: Türkiye'de Bugün Trendler */}
        {!skeletonPreview && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
                  <Flame className="w-5 h-5 text-[#FF2E54]" />
                  Türkiye’de Bugün Trendler
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Son 24 saatte en çok izlenen ve bölüm açılan diziler
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrending('left')}
                  className="hidden md:flex w-9 h-9 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-white/10 text-[#F8FAFC] items-center justify-center transition-colors"
                  aria-label="Sola kaydır"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrending('right')}
                  className="hidden md:flex w-9 h-9 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-white/10 text-[#F8FAFC] items-center justify-center transition-colors"
                  aria-label="Sağa kaydır"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  to="/kesfet?category=Trendler"
                  className="text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1 ml-1"
                >
                  Tümü <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div
              ref={trendingRailRef}
              className="flex gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
            >
              {trendingDramas.map((drama, i) => (
                <div
                  key={drama.id}
                  className="w-[160px] sm:w-[200px] lg:w-[225px] shrink-0 snap-start"
                >
                  <DramaCard drama={drama} rank={i + 1} index={i} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Mid-Page Full-Width Featured Spotlight Banner */}
        {!skeletonPreview && (
          <section className="relative rounded-2xl overflow-hidden border border-[rgba(139,92,246,0.38)] bg-[#141022]">
            <img
              src={spotlightDrama.backdropUrl}
              alt={spotlightDrama.title}
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#120D1D] via-[#120D1D]/85 to-[#25153B]/45" />

            <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-[1fr_180px] gap-6 items-center">
              <div className="space-y-3.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#8B5CF6] text-white">
                    <Sparkles className="w-3 h-3" />
                    HAFTANIN AI ÖZEL YAPIMI
                  </span>
                  <span className="text-xs text-[#DDD6FE] font-semibold tabular-nums">
                    ★ {spotlightDrama.rating} · {spotlightDrama.totalEpisodes} Bölüm
                  </span>
                </div>

                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
                  {spotlightDrama.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {spotlightDrama.synopsis}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to={`/izle/${spotlightDrama.slug}/1`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors shadow-[0_8px_24px_-6px_rgba(139,92,246,0.6)]"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    1. Bölümü İzle
                  </Link>
                  <Link
                    to={`/dizi/${spotlightDrama.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors"
                  >
                    Diziye Git <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <Link
                to={`/dizi/${spotlightDrama.slug}`}
                className="hidden md:block w-[165px] aspect-[9/16] rounded-xl overflow-hidden border border-white/20 shadow-2xl ml-auto hover:scale-105 transition-transform"
              >
                <img
                  src={spotlightDrama.posterUrl}
                  alt={spotlightDrama.title}
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
          </section>
        )}

        {/* 6. Category Filter + 9:16 Discovery Grid */}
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
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border ${
                      active
                        ? 'bg-[#FF2E54] text-white border-[#FF2E54] font-semibold shadow-[0_6px_18px_-4px_rgba(255,46,84,0.5)]'
                        : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
                    }`}
                  >
                    {cat === 'AI Özel' && (
                      <Sparkles
                        className={`w-3.5 h-3.5 inline mr-1.5 ${
                          active ? 'text-white' : 'text-[#8B5CF6]'
                        }`}
                      />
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
              {filteredDramas.map((drama, idx) => (
                <DramaCard key={drama.id} drama={drama} index={idx} />
              ))}
            </div>
          )}
        </section>

        {/* 7. Vibrant AI Studio & VIP Showcase Banners */}
        {!skeletonPreview && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#1F1435] via-[#141122] to-[#0E0E15] border border-[rgba(139,92,246,0.4)] flex flex-col justify-between gap-6">
              <div className="space-y-3 relative z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#8B5CF6]/20 text-[#DDD6FE] border border-[#8B5CF6]/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  DiziReels AI Studio
                </span>
                <h3 className="font-display font-bold text-2xl text-[#F8FAFC]">
                  Yapay Zeka ile Üretilen Yeni Nesil Evrenler
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Şeffaf <span className="text-[#DDD6FE] font-semibold">AI Üretimi</span> etiketiyle
                  işaretlenen bilimkurgu ve psikolojik gerilim serilerini keşfet.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 relative z-10 gap-3">
                <div className="flex -space-x-2">
                  {aiDramas.map((d) => (
                    <img
                      key={d.id}
                      src={d.posterUrl}
                      alt={d.title}
                      className="w-10 h-14 object-cover rounded-md border-2 border-[#141222] shadow-md"
                    />
                  ))}
                </div>
                <Link
                  to="/kesfet?type=AiGenerated"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors shadow-[0_8px_22px_-6px_rgba(139,92,246,0.55)]"
                >
                  AI Kataloğunu İncele
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#2B1D10] via-[#171316] to-[#0E0E15] border border-[rgba(245,184,65,0.4)] flex flex-col justify-between gap-6">
              <div className="space-y-3 relative z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-[#F5B841]/20 text-[#FCD34D] border border-[#F5B841]/40">
                  <Crown className="w-3.5 h-3.5" />
                  DİZİREELS VIP
                </span>
                <h3 className="font-display font-bold text-2xl text-[#F8FAFC]">
                  Tüm Kilitli Bölümleri Sınırsız ve Reklamsız İzle
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Coin beklemeden 60 bölümlük sezonları tek nefeste bitir, her ay hediye Bonus Coin
                  kazan.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 relative z-10 gap-3">
                <div className="text-sm text-[#94A3B8]">
                  Yıllık planda aylık{' '}
                  <span className="text-[#F5B841] font-bold tabular-nums">₺124,99</span>’dan
                  başlayan fiyatlarla
                </div>
                <Link
                  to="/magaza"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#F5B841] to-[#FBBF24] hover:brightness-110 text-[#08080C] text-sm font-bold transition-all shrink-0 shadow-[0_8px_22px_-6px_rgba(245,184,65,0.5)]"
                >
                  VIP’yi Keşfet
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
