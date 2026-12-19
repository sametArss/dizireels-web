import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Eye, Sparkles, Crown, Bookmark, Check } from 'lucide-react'
import { Drama } from '../data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'

interface DramaCardProps {
  drama: Drama
  rank?: number
}

export const DramaCard: React.FC<DramaCardProps> = ({ drama, rank }) => {
  const { favorites, toggleFavorite } = useApp()
  const isFav = favorites.includes(drama.slug)

  return (
    <div className="group relative flex flex-col">
      <div
        className={`relative aspect-[9/16] rounded-xl overflow-hidden bg-gradient-to-b ${drama.accentGradient} border border-[rgba(255,255,255,0.08)] group-hover:border-[rgba(255,255,255,0.22)] transition-all duration-200`}
      >
        <Link to={`/dizi/${drama.slug}`} className="block w-full h-full">
          <img
            src={drama.posterUrl}
            alt={drama.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/30 to-transparent" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5 pointer-events-none">
          <div className="flex flex-wrap gap-1">
            {drama.contentType === 'AiGenerated' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#8B5CF6]/90 text-white backdrop-blur-sm">
                <Sparkles className="w-2.5 h-2.5" />
                AI
              </span>
            )}
            {drama.accessModel === 'VIP' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F5B841] text-[#08080C]">
                <Crown className="w-2.5 h-2.5" />
                VIP
              </span>
            )}
            {drama.contentType === 'Original' && drama.accessModel !== 'VIP' && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#08080C]/75 text-[#F8FAFC] border border-[rgba(255,255,255,0.14)] backdrop-blur-sm">
                ORIGINAL
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-[#08080C]/70 text-[#F8FAFC] backdrop-blur-sm tabular-nums">
            <Eye className="w-2.5 h-2.5 text-[#94A3B8]" />
            {drama.views}
          </span>
        </div>

        {/* Optional Rank Number */}
        {rank && (
          <div className="absolute bottom-14 left-2.5 font-display font-extrabold text-4xl leading-none text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] pointer-events-none select-none">
            {rank}
          </div>
        )}

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#08080C]/35 backdrop-blur-[1px] pointer-events-none group-hover:pointer-events-auto">
          <Link
            to={`/izle/${drama.slug}/1`}
            className="w-11 h-11 rounded-full bg-[#FF2E54] hover:bg-[#E11D48] text-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105"
            title="1. Bölümü Oynat"
          >
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleFavorite(drama.slug)
            }}
            className={`w-9 h-9 rounded-full border flex items-center justify-center backdrop-blur-md transition-colors ${
              isFav
                ? 'bg-[#F8FAFC] text-[#08080C] border-white'
                : 'bg-[#111118]/80 text-white border-[rgba(255,255,255,0.2)] hover:bg-[#1F1F2E]'
            }`}
            title={isFav ? 'Listemden Çıkar' : 'Listeme Ekle'}
          >
            {isFav ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Info inside Poster */}
        <Link
          to={`/dizi/${drama.slug}`}
          className="absolute bottom-0 inset-x-0 p-3 pt-8 pointer-events-auto"
        >
          <h3 className="font-display font-bold text-sm text-[#F8FAFC] leading-snug line-clamp-1 group-hover:text-white">
            {drama.title}
          </h3>
          <div className="mt-1 flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span className="truncate">{drama.categories[0]}</span>
            <span className="tabular-nums shrink-0">{drama.totalEpisodes} Bölüm</span>
          </div>
        </Link>
      </div>
    </div>
  )
}
