import React from 'react'
import { Film, RotateCcw } from 'lucide-react'

export const PosterCardSkeleton: React.FC = () => (
  <div className="flex flex-col gap-2">
    <div className="aspect-[9/16] rounded-xl skeleton-shimmer border border-[rgba(255,255,255,0.06)]" />
  </div>
)

export const CatalogGridSkeleton: React.FC<{ count?: number }> = ({ count = 10 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <PosterCardSkeleton key={i} />
    ))}
  </div>
)

export const HeroSkeleton: React.FC = () => (
  <div className="relative h-[520px] lg:h-[580px] rounded-2xl overflow-hidden skeleton-shimmer border border-[rgba(255,255,255,0.08)]">
    <div className="absolute bottom-10 left-8 lg:left-12 space-y-4 max-w-xl">
      <div className="h-5 w-36 rounded bg-white/10" />
      <div className="h-12 w-96 max-w-full rounded bg-white/10" />
      <div className="h-4 w-80 max-w-full rounded bg-white/10" />
      <div className="flex gap-3 pt-2">
        <div className="h-11 w-40 rounded-lg bg-white/15" />
        <div className="h-11 w-36 rounded-lg bg-white/10" />
      </div>
    </div>
  </div>
)

export const DetailPageSkeleton: React.FC = () => (
  <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
      <div className="aspect-[9/16] rounded-xl skeleton-shimmer" />
      <div className="space-y-4 py-4">
        <div className="h-5 w-44 rounded skeleton-shimmer" />
        <div className="h-10 w-80 rounded skeleton-shimmer" />
        <div className="h-20 w-full max-w-2xl rounded skeleton-shimmer" />
        <div className="flex gap-3 pt-2">
          <div className="h-11 w-44 rounded-lg skeleton-shimmer" />
          <div className="h-11 w-36 rounded-lg skeleton-shimmer" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="h-16 rounded-lg skeleton-shimmer" />
      ))}
    </div>
  </div>
)

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-20 px-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)]">
    <div className="w-14 h-14 rounded-2xl bg-[#171721] border border-[rgba(255,255,255,0.08)] flex items-center justify-center mb-4">
      <Film className="w-6 h-6 text-[#64748B]" />
    </div>
    <h3 className="font-display font-bold text-lg text-[#F8FAFC]">{title}</h3>
    <p className="text-sm text-[#94A3B8] max-w-md mt-1.5 leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-6 inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.14)] text-sm font-medium text-[#F8FAFC] transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        {actionLabel}
      </button>
    )}
  </div>
)
