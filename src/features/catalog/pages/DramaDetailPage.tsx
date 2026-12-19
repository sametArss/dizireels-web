import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Play,
  Bookmark,
  Check,
  Share2,
  Star,
  Sparkles,
  Info,
  Lock,
  Crown,
  Unlock,
  Coins,
} from 'lucide-react'
import { generateEpisodes, MOCK_DRAMAS } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { DetailPageSkeleton } from '../../../shared/components/ui/Skeletons'
import { NotFoundPage } from '../../../shared/pages/errors/ErrorPages'

export const DramaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const {
    favorites,
    toggleFavorite,
    isEpisodeUnlocked,
    watchHistory,
    showToast,
    skeletonPreview,
    role,
  } = useApp()

  const [aiTooltipOpen, setAiTooltipOpen] = useState(false)
  const [rangeIndex, setRangeIndex] = useState(0)

  const drama = MOCK_DRAMAS.find((d) => d.slug === slug)

  const episodes = useMemo(() => (drama ? generateEpisodes(drama) : []), [drama])

  if (skeletonPreview) return <DetailPageSkeleton />
  if (!drama) return <NotFoundPage />

  const isFav = favorites.includes(drama.slug)
  const resumeEntry = watchHistory.find((w) => w.slug === drama.slug)
  const primaryEpisode = resumeEntry ? resumeEntry.episode : 1

  const chunkSize = 20
  const chunks = []
  for (let i = 0; i < episodes.length; i += chunkSize) {
    chunks.push(episodes.slice(i, i + chunkSize))
  }
  const activeChunk = chunks[rangeIndex] || episodes

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
    }
    showToast('Dizi bağlantısı panoya kopyalandı.', 'success')
  }

  return (
    <div className="pb-12">
      {/* Backdrop Hero */}
      <div className="relative border-b border-[rgba(255,255,255,0.08)] overflow-hidden">
        <img
          src={drama.backdropUrl}
          alt={drama.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/80 to-[#08080C]/40" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
            {/* 9:16 Vertical Cover */}
            <div className="w-52 sm:w-60 lg:w-full mx-auto lg:mx-0 aspect-[9/16] rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.14)] shadow-2xl bg-[#171721]">
              <img
                src={drama.posterUrl}
                alt={drama.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Metadata & Actions */}
            <div className="space-y-5">
              {/* Top Badges + AI Transparency Tooltip */}
              <div className="flex flex-wrap items-center gap-2.5">
                {drama.contentType === 'AiGenerated' ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setAiTooltipOpen((o) => !o)}
                      onMouseEnter={() => setAiTooltipOpen(true)}
                      onMouseLeave={() => setAiTooltipOpen(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/30 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Üretimi
                      <Info className="w-3.5 h-3.5 opacity-80" />
                    </button>
                    {aiTooltipOpen && (
                      <div className="absolute left-0 top-9 z-30 w-72 p-3.5 rounded-xl bg-[#111118] border border-[rgba(139,92,246,0.4)] shadow-2xl text-xs text-[#94A3B8] leading-relaxed">
                        <div className="font-semibold text-[#F8FAFC] mb-1">
                          İçerik Şeffaflık Bildirimi
                        </div>
                        Bu yapımın görsel sahneleri ve/veya seslendirme katmanları yapay zeka
                        destekli üretim araçları kullanılarak DiziReels AI Studio tarafından
                        hazırlanmıştır.
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)]">
                    {drama.contentType}
                  </span>
                )}

                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)]">
                  {drama.ageRating}
                </span>
                <span className="text-xs text-[#94A3B8] tabular-nums">{drama.year}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B841] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F5B841]" />
                  {drama.rating} / 10
                </span>
                <span className="text-xs text-[#94A3B8] tabular-nums">
                  {drama.totalEpisodes} Bölüm · {drama.views} İzlenme
                </span>
              </div>

              <div>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#F8FAFC]">
                  {drama.title}
                </h1>
                <p className="text-base text-[#94A3B8] mt-2 font-medium">{drama.tagline}</p>
              </div>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl">
                {drama.synopsis}
              </p>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {drama.categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/kesfet?category=${encodeURIComponent(cat)}`}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#171721] hover:bg-[#1F1F2E] text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(255,255,255,0.08)] transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/izle/${drama.slug}/${primaryEpisode}`}
                  className="inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#FF2E54]/15"
                >
                  <Play className="w-4 h-4 fill-white" />
                  {resumeEntry
                    ? `${resumeEntry.episode}. Bölümden Devam Et`
                    : '1. Bölümü İzle (Ücretsiz)'}
                </Link>

                <button
                  type="button"
                  onClick={() => toggleFavorite(drama.slug)}
                  className={`inline-flex items-center gap-2 h-12 px-5 rounded-xl text-sm font-semibold border transition-colors ${
                    isFav
                      ? 'bg-[#F8FAFC] text-[#08080C] border-white'
                      : 'bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border-[rgba(255,255,255,0.14)]'
                  }`}
                >
                  {isFav ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  {isFav ? 'Listemde' : 'Listeme Ekle'}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 h-12 px-4 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(255,255,255,0.08)] text-sm font-medium transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  Paylaş
                </button>
              </div>

              {/* Cast Section */}
              <div className="pt-4 space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Oyuncu &amp; Seslendirme Kadrosu
                </h2>
                <div className="flex flex-wrap gap-3">
                  {drama.cast.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center gap-3 pr-4 pl-2 py-2 rounded-xl bg-[#111118]/90 border border-[rgba(255,255,255,0.08)]"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-10 h-10 rounded-lg object-cover bg-[#171721]"
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#F8FAFC]">{member.name}</div>
                        <div className="text-[11px] text-[#64748B]">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Season & Episode Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
              1. Sezon Bölümleri{' '}
              <span className="text-[#64748B] font-normal text-base tabular-nums">
                ({drama.totalEpisodes} Bölüm)
              </span>
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              İlk {drama.freeEpisodes} bölüm ücretsiz. Sonraki bölümleri 15 Coin ile veya VIP
              üyelikle anında açabilirsin.
            </p>
          </div>

          {/* Range Tabs */}
          {chunks.length > 1 && (
            <div className="flex items-center gap-1.5 bg-[#111118] p-1 rounded-xl border border-[rgba(255,255,255,0.08)]">
              {chunks.map((chunk, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRangeIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                    rangeIndex === idx
                      ? 'bg-[#FF2E54] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {chunk[0].number}–{chunk[chunk.length - 1].number}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {activeChunk.map((ep) => {
            const unlocked = isEpisodeUnlocked(drama.slug, ep.number, drama.freeEpisodes)
            const isFree = ep.access === 'free'
            const isVip = ep.access === 'vip'

            return (
              <Link
                key={ep.number}
                to={`/izle/${drama.slug}/${ep.number}`}
                className="group p-3.5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#FF2E54] tabular-nums">
                      BÖLÜM {ep.number}
                    </span>
                    <span className="text-[11px] text-[#64748B] tabular-nums">{ep.duration}</span>
                  </div>
                  <div className="text-sm font-medium text-[#F8FAFC] truncate mt-0.5">
                    {ep.title.replace(`${ep.number}. Bölüm — `, '')}
                  </div>
                </div>

                <div className="shrink-0">
                  {isFree ? (
                    <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25">
                      Ücretsiz
                    </span>
                  ) : unlocked ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]">
                      <Unlock className="w-3 h-3 text-[#10B981]" />
                      {role === 'vip' ? 'VIP Açık' : 'Açık'}
                    </span>
                  ) : isVip ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                      <Crown className="w-3 h-3" />
                      VIP
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-[#08080C] text-[#F5B841] border border-[rgba(255,255,255,0.08)] tabular-nums">
                      <Lock className="w-3 h-3 text-[#64748B]" />
                      <Coins className="w-3 h-3" />
                      {ep.coinPrice}
                    </span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
