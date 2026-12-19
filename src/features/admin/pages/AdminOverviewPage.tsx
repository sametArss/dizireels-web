import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Eye,
  Users,
  CheckCircle2,
  Coins,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import {
  DAILY_VIEWS_TREND,
  EPISODE_DROPOFF_FUNNEL,
} from '../data/mockAdminAndBilling'

export const AdminOverviewPage: React.FC = () => {
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(
    DAILY_VIEWS_TREND.length - 1
  )

  const kpis = [
    {
      label: 'Toplam İzlenme',
      value: '34,6M',
      delta: '+18,4%',
      icon: <Eye className="w-4 h-4 text-[#FF2E54]" />,
    },
    {
      label: 'Aktif İzleyici (24s)',
      value: '48.240',
      delta: '+9,2%',
      icon: <Users className="w-4 h-4 text-[#8B5CF6]" />,
    },
    {
      label: 'Bölüm Tamamlama',
      value: '%78,4',
      delta: '+2,1%',
      icon: <CheckCircle2 className="w-4 h-4 text-[#10B981]" />,
    },
    {
      label: 'Paywall Dönüşüm',
      value: '%14,2',
      delta: '+1,6%',
      icon: <TrendingUp className="w-4 h-4 text-[#F5B841]" />,
    },
    {
      label: 'Aylık Coin / VIP Geliri',
      value: '₺1.482.900',
      delta: '+24,8%',
      icon: <Coins className="w-4 h-4 text-[#F5B841]" />,
    },
  ]

  // SVG Line Chart calculations
  const chartW = 640
  const chartH = 220
  const padX = 28
  const padY = 20
  const maxVal = 1800
  const minVal = 600

  const points = DAILY_VIEWS_TREND.map((d, idx) => {
    const x =
      padX + (idx / (DAILY_VIEWS_TREND.length - 1)) * (chartW - padX * 2)
    const y =
      chartH -
      padY -
      ((d.viewsK - minVal) / (maxVal - minVal)) * (chartH - padY * 2)
    return { ...d, x, y }
  })

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ')

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    chartH - padY
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(chartH - padY).toFixed(1)} Z`

  const activePoint =
    hoveredDayIdx !== null ? points[hoveredDayIdx] : points[points.length - 1]

  const topDramas = [...MOCK_DRAMAS]
    .sort((a, b) => b.viewsNumeric - a.viewsNumeric)
    .slice(0, 6)
    .map((d, idx) => ({
      ...d,
      completionRate: (82.4 - idx * 2.1).toFixed(1),
      paywallConv: (16.8 - idx * 1.3).toFixed(1),
      coinRevenue: Math.round((d.viewsNumeric / 1000) * (18 - idx * 1.4)),
    }))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF2E54]">
            Yönetim &amp; İzlenme Analitiği
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC] mt-1">
            Platform Genel Bakış
          </h1>
        </div>
        <div className="text-xs text-[#64748B] tabular-nums">
          Son güncelleme: 19 Aralık 2026 · Canlı Demo Verisi
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="p-5 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#94A3B8]">{kpi.label}</span>
              <div className="w-8 h-8 rounded-lg bg-[#171721] flex items-center justify-center">
                {kpi.icon}
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display font-extrabold text-2xl text-[#F8FAFC] tabular-nums">
                {kpi.value}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#10B981]/15 text-[#10B981] tabular-nums">
                {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Chart 1: Daily Views Trend */}
        <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base text-[#F8FAFC]">
                Günlük İzlenme Trendi (Son 14 Gün)
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Bölüm başlatma sayıları (Bin / Gün)
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs text-[#94A3B8]">{activePoint.day}</div>
              <div className="font-display font-bold text-lg text-[#FF2E54] tabular-nums">
                {(activePoint.viewsK / 1000).toFixed(2)}M
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-56 overflow-visible"
              role="img"
              aria-label="Günlük izlenme trendi grafiği"
            >
              <defs>
                <linearGradient id="viewsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF2E54" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#FF2E54" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines */}
              {[0, 0.33, 0.66, 1].map((t, idx) => {
                const y = padY + t * (chartH - padY * 2)
                return (
                  <line
                    key={idx}
                    x1={padX}
                    x2={chartW - padX}
                    y1={y}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />
                )
              })}

              {/* Area & Line */}
              <path d={areaPath} fill="url(#viewsArea)" />
              <path
                d={linePath}
                fill="none"
                stroke="#FF2E54"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive Points */}
              {points.map((p, idx) => {
                const isSelected = idx === hoveredDayIdx
                return (
                  <g
                    key={p.day}
                    onMouseEnter={() => setHoveredDayIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isSelected ? 5 : 3}
                      fill={isSelected ? '#F8FAFC' : '#FF2E54'}
                      stroke="#FF2E54"
                      strokeWidth={isSelected ? 2.5 : 0}
                    />
                    {(idx === 0 || idx === 6 || idx === points.length - 1) && (
                      <text
                        x={p.x}
                        y={chartH - 2}
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="10"
                      >
                        {p.day}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Chart 2: Episode Drop-off Funnel (1 -> 10) */}
        <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base text-[#F8FAFC]">
                Bölüm Bazında Terk (Drop-off) Hunisi
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                1. Bölümden 10. Bölüme izleyici tutunma oranı (6. Bölüm Paywall geçişi)
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF2E54]" />
                Ücretsiz (1–5)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#F5B841]" />
                Paywall (6–10)
              </span>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-1.5 sm:gap-2 pt-4">
            {EPISODE_DROPOFF_FUNNEL.map((item, idx) => (
              <div
                key={item.ep}
                className="flex-1 min-w-0 flex flex-col items-center gap-1.5 sm:gap-2 h-full justify-end"
              >
                <span className="text-[9px] sm:text-[11px] font-bold text-[#F8FAFC] tabular-nums">
                  %{item.retention}
                </span>
                <div className="w-full bg-[#171721] rounded-t-lg h-full flex items-end overflow-hidden border border-[rgba(255,255,255,0.05)]">
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 ${
                      item.paywall ? 'bg-[#F5B841]' : 'bg-[#FF2E54]'
                    }`}
                    style={{ height: `${item.retention}%` }}
                  />
                </div>
                <span className="text-[9px] sm:text-[10px] text-[#94A3B8] whitespace-nowrap">
                  <span className="sm:hidden">B{idx + 1}</span>
                  <span className="hidden sm:inline">{item.ep}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Dramas Table */}
      <div className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-base text-[#F8FAFC]">
              En Çok İzlenen &amp; En Çok Coin Kazandıran Diziler
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Son 30 gün performans ve gelir kırılımı
            </p>
          </div>
          <Link
            to="/admin/icerikler"
            className="text-xs font-semibold text-[#FF2E54] hover:underline inline-flex items-center gap-1"
          >
            Tüm İçerikleri Yönet <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Card List (< md) */}
        <div className="md:hidden divide-y divide-[rgba(255,255,255,0.06)]">
          {topDramas.map((d) => (
            <div key={d.id} className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={d.posterUrl}
                  alt={d.title}
                  className="w-10 h-14 rounded-md object-cover bg-[#171721] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-[#F8FAFC] truncate">{d.title}</div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {d.totalEpisodes} Bölüm · {d.contentType}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-[#F5B841] tabular-nums">
                    {d.coinRevenue.toLocaleString('tr-TR')} Coin
                  </div>
                  <div className="text-[11px] text-[#94A3B8] tabular-nums">{d.views}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#171721] flex justify-between">
                  <span className="text-[#64748B]">Tamamlama</span>
                  <span className="text-[#10B981] font-semibold tabular-nums">
                    %{d.completionRate}
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#171721] flex justify-between">
                  <span className="text-[#64748B]">Paywall</span>
                  <span className="text-[#F8FAFC] font-semibold tabular-nums">
                    %{d.paywallConv}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table (md+) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] bg-[#08080C]/50">
                <th className="py-3.5 px-6">Dizi</th>
                <th className="py-3.5 px-5">İçerik Tipi</th>
                <th className="py-3.5 px-5 text-right">Toplam İzlenme</th>
                <th className="py-3.5 px-5 text-right">Tamamlama</th>
                <th className="py-3.5 px-5 text-right">Paywall Dönüşüm</th>
                <th className="py-3.5 px-6 text-right">Üretilen Coin Geliri</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.06)] text-sm">
              {topDramas.map((d) => (
                <tr key={d.id} className="hover:bg-[#171721]/60 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={d.posterUrl}
                        alt={d.title}
                        className="w-9 h-12 rounded-md object-cover bg-[#171721] shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-[#F8FAFC]">{d.title}</div>
                        <div className="text-xs text-[#64748B]">{d.totalEpisodes} Bölüm</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    {d.contentType === 'AiGenerated' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#8B5CF6]/20 text-[#C4B5FD]">
                        <Sparkles className="w-3 h-3" />
                        AiGenerated
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#171721] text-[#94A3B8]">
                        {d.contentType}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-5 text-right font-semibold text-[#F8FAFC] tabular-nums">
                    {d.views}
                  </td>
                  <td className="py-3.5 px-5 text-right text-[#10B981] font-medium tabular-nums">
                    %{d.completionRate}
                  </td>
                  <td className="py-3.5 px-5 text-right text-[#94A3B8] tabular-nums">
                    %{d.paywallConv}
                  </td>
                  <td className="py-3.5 px-6 text-right font-bold text-[#F5B841] tabular-nums">
                    {d.coinRevenue.toLocaleString('tr-TR')} Coin
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
