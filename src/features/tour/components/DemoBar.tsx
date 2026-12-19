import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
  LifeBuoy,
  Wrench,
  RotateCw,
  X,
} from 'lucide-react'
import { useApp, UserRole } from '../../../shared/context/AppContext'

export const DemoBar: React.FC = () => {
  const [expanded, setExpanded] = useState(false)
  const { role, setRole, skeletonPreview, setSkeletonPreview, triggerPreloader } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  const isWatchMobile = location.pathname.startsWith('/izle/')

  const roles: { id: UserRole; label: string }[] = [
    { id: 'guest', label: 'Misafir' },
    { id: 'member', label: 'Üye' },
    { id: 'vip', label: 'VIP' },
    { id: 'admin', label: 'Admin' },
  ]

  const errorRoutes = [
    { path: '/401', label: '401' },
    { path: '/403', label: '403' },
    { path: '/404', label: '404' },
    { path: '/500', label: '500' },
  ]

  const roleBadgeLabel =
    role === 'guest'
      ? 'Misafir'
      : role === 'vip'
      ? 'VIP'
      : role === 'admin'
      ? 'Admin'
      : 'Üye'

  const renderPanelContent = (closeAfterAction = false) => (
    <div className="space-y-3.5">
      {/* Role Switcher */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-[#64748B]">Kullanıcı Rolü</div>
        <div className="grid grid-cols-4 gap-1 bg-[#08080C] p-1 rounded-lg border border-[rgba(255,255,255,0.06)]">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setRole(r.id)
                if (closeAfterAction) setExpanded(false)
              }}
              className={`min-h-[36px] py-1.5 rounded-md text-xs font-medium transition-colors ${
                role === r.id
                  ? r.id === 'vip'
                    ? 'bg-[#F5B841] text-[#08080C] font-semibold'
                    : r.id === 'admin'
                    ? 'bg-[#8B5CF6] text-white font-semibold'
                    : 'bg-[#FF2E54] text-white'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Shortcuts */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-[#64748B]">
          Hızlı Kısayollar &amp; Sistem Sayfaları
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              navigate('/admin')
              if (closeAfterAction) setExpanded(false)
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              location.pathname.startsWith('/admin')
                ? 'bg-[#8B5CF6]/20 text-[#C4B5FD] border-[#8B5CF6]/50'
                : 'bg-[#171721] text-[#F8FAFC] border-[rgba(255,255,255,0.12)] hover:bg-[#1F1F2E]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#8B5CF6]" />
            /admin
          </button>

          <button
            type="button"
            onClick={() => {
              navigate('/destek')
              if (closeAfterAction) setExpanded(false)
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              location.pathname === '/destek'
                ? 'bg-[#FF2E54]/15 text-[#FF2E54] border-[#FF2E54]/40'
                : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
            }`}
          >
            <LifeBuoy className="w-3 h-3" />
            /destek
          </button>

          <button
            type="button"
            onClick={() => {
              navigate('/bakim')
              if (closeAfterAction) setExpanded(false)
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              location.pathname === '/bakim'
                ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40'
                : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
            }`}
          >
            <Wrench className="w-3 h-3" />
            /bakim
          </button>

          {errorRoutes.map((err) => {
            const active = location.pathname === err.path
            return (
              <button
                key={err.path}
                type="button"
                onClick={() => {
                  navigate(err.path)
                  if (closeAfterAction) setExpanded(false)
                }}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold tabular-nums border transition-colors ${
                  active
                    ? 'bg-[#FF2E54]/15 text-[#FF2E54] border-[#FF2E54]/40'
                    : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
                }`}
              >
                {err.label}
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => {
              setSkeletonPreview(!skeletonPreview)
              if (closeAfterAction) setExpanded(false)
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              skeletonPreview
                ? 'bg-[#8B5CF6]/20 text-[#C4B5FD] border-[#8B5CF6]/50'
                : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Skeleton
          </button>

          <button
            type="button"
            onClick={() => {
              setExpanded(false)
              triggerPreloader()
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border bg-[#171721] text-[#F5B841] border-[rgba(245,184,65,0.3)] hover:bg-[#1F1F2E] transition-colors"
          >
            <RotateCw className="w-3 h-3" />
            Açılış Animasyonu
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* MOBILE COMPACT FAB (< md) — positioned above MobileBottomNav (or bottom-left on WatchPage) */}
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={`md:hidden fixed z-50 w-11 h-11 rounded-full bg-[#111118]/95 backdrop-blur-md border border-[rgba(255,255,255,0.18)] shadow-2xl flex items-center justify-center text-[#FF2E54] ${
            isWatchMobile ? 'bottom-24 left-3' : 'bottom-20 right-3'
          }`}
          aria-label="UI Önizleme Barını Aç"
          title="UI Önizleme Barı"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      )}

      {/* MOBILE BOTTOM SHEET (< md) */}
      {expanded && (
        <div
          className="md:hidden fixed inset-0 z-[85] flex flex-col justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        >
          <div
            className="w-full rounded-t-2xl bg-[#111118] border-t border-[rgba(255,255,255,0.16)] p-5 space-y-4"
            style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#FF2E54]" />
                <span className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
                  UI Önizleme Barı ({roleBadgeLabel})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="w-9 h-9 rounded-lg bg-[#171721] text-[#94A3B8] flex items-center justify-center"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderPanelContent(true)}
          </div>
        </div>
      )}

      {/* DESKTOP & TABLET COLLAPSIBLE BAR (md+) */}
      <div className="hidden md:block fixed bottom-4 right-4 z-50">
        {!expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex items-center gap-2 h-10 px-3.5 rounded-xl bg-[#111118]/95 backdrop-blur-md border border-[rgba(255,255,255,0.16)] hover:border-[rgba(255,255,255,0.28)] shadow-2xl text-xs font-semibold text-[#F8FAFC] transition-all"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF2E54]" />
            <span>UI Önizleme Barı</span>
            <span className="px-1.5 py-0.5 rounded bg-[#1F1F2E] text-[10px] text-[#94A3B8]">
              {roleBadgeLabel}
            </span>
            <ChevronUp className="w-3.5 h-3.5 text-[#64748B]" />
          </button>
        ) : (
          <div className="w-[410px] rounded-2xl bg-[#111118]/95 backdrop-blur-xl border border-[rgba(255,255,255,0.16)] shadow-2xl p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#FF2E54]" />
                <span className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
                  UI Önizleme Barı
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E]"
                aria-label="Küçült"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            {renderPanelContent(false)}
          </div>
        )}
      </div>
    </>
  )
}
