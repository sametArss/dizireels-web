import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Sparkles, Crown, Coins, ExternalLink } from 'lucide-react'
import { MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import { PublishStatus, useApp } from '../../../shared/context/AppContext'

export const AdminContentPage: React.FC = () => {
  const { dramaPublishStatus, setDramaPublishStatus } = useApp()
  const [query, setQuery] = useState('')
  const [accessFilter, setAccessFilter] = useState<'Tümü' | 'Ücretsiz' | 'Coin' | 'VIP'>('Tümü')

  const filtered = MOCK_DRAMAS.filter((d) => {
    if (query.trim() && !d.title.toLowerCase().includes(query.toLowerCase())) return false
    if (accessFilter !== 'Tümü' && d.accessModel !== accessFilter) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">
            Katalog Operasyonları
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC] mt-1">
            İçerik &amp; Bölüm Yönetimi
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Dizi ara..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.08)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54]"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#111118] p-1 rounded-xl border border-[rgba(255,255,255,0.08)]">
            {(['Tümü', 'Ücretsiz', 'Coin', 'VIP'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setAccessFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  accessFilter === f
                    ? 'bg-[#1F1F2E] text-[#F8FAFC] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden">
        {/* Mobile Card View (< md) */}
        <div className="md:hidden divide-y divide-[rgba(255,255,255,0.06)]">
          {filtered.map((d) => {
            const status: PublishStatus = dramaPublishStatus[d.slug] || 'Yayında'
            return (
              <div key={d.id} className="p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={d.posterUrl}
                    alt={d.title}
                    className="w-10 h-14 rounded-md object-cover bg-[#171721] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm text-[#F8FAFC] truncate">{d.title}</div>
                    <div className="text-xs text-[#64748B] truncate">
                      {d.totalEpisodes} Bölüm · {d.views} İzlenme
                    </div>
                  </div>
                  <Link
                    to={`/dizi/${d.slug}`}
                    className="w-9 h-9 rounded-lg bg-[#171721] text-[#94A3B8] flex items-center justify-center shrink-0"
                    aria-label="Önizle"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-1 rounded text-[11px] font-semibold bg-[#171721] text-[#F5B841]">
                      {d.accessModel}
                    </span>
                    {d.contentType === 'AiGenerated' && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold bg-[#8B5CF6]/20 text-[#C4B5FD]">
                        <Sparkles className="w-3 h-3" />
                        AiGenerated
                      </span>
                    )}
                  </div>

                  <select
                    value={status}
                    onChange={(e) =>
                      setDramaPublishStatus(d.slug, e.target.value as PublishStatus)
                    }
                    className="h-9 px-2.5 rounded-lg text-xs font-semibold bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)]"
                  >
                    <option value="Yayında">Yayında</option>
                    <option value="Taslak">Taslak</option>
                    <option value="Arşiv">Arşiv</option>
                  </select>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop Table (md+) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] bg-[#08080C]/50">
                <th className="py-3.5 px-5">Dizi</th>
                <th className="py-3.5 px-4">Bölümler</th>
                <th className="py-3.5 px-4">İzlenme</th>
                <th className="py-3.5 px-4">Erişim Tipi</th>
                <th className="py-3.5 px-4">İçerik Kaynağı</th>
                <th className="py-3.5 px-4">Yayın Durumu</th>
                <th className="py-3.5 px-5 text-right">Önizle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.06)] text-sm">
              {filtered.map((d) => {
                const status: PublishStatus = dramaPublishStatus[d.slug] || 'Yayında'
                return (
                  <tr key={d.id} className="hover:bg-[#171721]/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={d.posterUrl}
                          alt={d.title}
                          className="w-9 h-12 rounded-md object-cover bg-[#171721] shrink-0"
                        />
                        <div>
                          <div className="font-semibold text-[#F8FAFC]">{d.title}</div>
                          <div className="text-xs text-[#64748B]">{d.categories.join(' · ')}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
                      <strong className="text-[#F8FAFC]">{d.totalEpisodes}</strong> Bölüm (İlk{' '}
                      {d.freeEpisodes} Ücretsiz)
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#F8FAFC] tabular-nums">
                      {d.views}
                    </td>
                    <td className="py-3.5 px-4">
                      {d.accessModel === 'VIP' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-[#F5B841]/15 text-[#F5B841]">
                          <Crown className="w-3 h-3" />
                          VIP
                        </span>
                      ) : d.accessModel === 'Coin' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#171721] text-[#F5B841] border border-[rgba(255,255,255,0.08)]">
                          <Coins className="w-3 h-3" />
                          Coin (15)
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#10B981]/15 text-[#10B981]">
                          Ücretsiz
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {d.contentType === 'AiGenerated' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/35">
                          <Sparkles className="w-3 h-3" />
                          AiGenerated
                        </span>
                      ) : (
                        <span className="text-xs text-[#94A3B8]">{d.contentType}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={status}
                        onChange={(e) =>
                          setDramaPublishStatus(d.slug, e.target.value as PublishStatus)
                        }
                        className={`h-8 px-2.5 rounded-lg text-xs font-semibold border outline-none cursor-pointer ${
                          status === 'Yayında'
                            ? 'bg-[#10B981]/12 text-[#10B981] border-[#10B981]/30'
                            : status === 'Taslak'
                            ? 'bg-[#F59E0B]/12 text-[#F59E0B] border-[#F59E0B]/30'
                            : 'bg-[#171721] text-[#94A3B8] border-[rgba(255,255,255,0.1)]'
                        }`}
                      >
                        <option value="Yayında" className="bg-[#111118] text-[#F8FAFC]">
                          Yayında
                        </option>
                        <option value="Taslak" className="bg-[#111118] text-[#F8FAFC]">
                          Taslak
                        </option>
                        <option value="Arşiv" className="bg-[#111118] text-[#F8FAFC]">
                          Arşiv
                        </option>
                      </select>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        to={`/dizi/${d.slug}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(255,255,255,0.08)]"
                      >
                        Aç <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
