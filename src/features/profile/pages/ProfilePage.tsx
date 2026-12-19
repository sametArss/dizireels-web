import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  History,
  Bookmark,
  Coins,
  Laptop,
  Settings,
  Crown,
  Play,
  Trash2,
  AlertTriangle,
  X,
  LogIn,
  Receipt,
  Download,
} from 'lucide-react'
import { useApp } from '../../../shared/context/AppContext'
import { MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import { DramaCard } from '../../catalog/components/DramaCard'
import { EmptyState } from '../../../shared/components/ui/Skeletons'

type TabId = 'history' | 'favorites' | 'ledger' | 'billing' | 'devices' | 'settings'

export const ProfilePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const {
    role,
    setRole,
    user,
    paidCoins,
    bonusCoins,
    totalCoins,
    favorites,
    watchHistory,
    ledger,
    invoices,
    vipSubscription,
    cancelVipSubscription,
    devices,
    revokeDevice,
    showToast,
  } = useApp()

  const initialTab = (searchParams.get('tab') as TabId) || 'history'
  const [activeTab, setActiveTab] = useState<TabId>(initialTab)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [deleteKvkkChecked, setDeleteKvkkChecked] = useState(false)

  useEffect(() => {
    const t = searchParams.get('tab') as TabId | null
    if (
      t &&
      ['history', 'favorites', 'ledger', 'billing', 'devices', 'settings'].includes(t)
    ) {
      setActiveTab(t)
    }
  }, [searchParams])

  const selectTab = (tab: TabId) => {
    setActiveTab(tab)
    setSearchParams({ tab })
  }

  if (role === 'guest') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#171721] border border-[rgba(255,255,255,0.1)] flex items-center justify-center">
          <LogIn className="w-6 h-6 text-[#FF2E54]" />
        </div>
        <h1 className="font-display font-bold text-2xl text-[#F8FAFC]">
          Hesabını Görüntülemek İçin Giriş Yap
        </h1>
        <p className="text-sm text-[#94A3B8] leading-relaxed">
          İzleme geçmişin, favori dizilerin ve Coin işlem dökümüne erişmek için DiziReels hesabınla
          oturum açmalısın.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/giris"
            className="h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center transition-colors"
          >
            Giriş Yap
          </Link>
          <button
            type="button"
            onClick={() => setRole('member')}
            className="h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-sm font-medium text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] transition-colors"
          >
            Demo Üye ile Devam Et
          </button>
        </div>
      </div>
    )
  }

  const favoriteDramas = MOCK_DRAMAS.filter((d) => favorites.includes(d.slug))
  const historyItems = watchHistory
    .map((h) => {
      const drama = MOCK_DRAMAS.find((d) => d.slug === h.slug)
      return drama ? { ...h, drama } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'history', label: 'İzleme Geçmişi', icon: <History className="w-4 h-4" /> },
    { id: 'favorites', label: 'Favorilerim', icon: <Bookmark className="w-4 h-4" /> },
    { id: 'ledger', label: 'Coin İşlem Geçmişi', icon: <Coins className="w-4 h-4" /> },
    { id: 'billing', label: 'Faturalar & Abonelik', icon: <Receipt className="w-4 h-4" /> },
    { id: 'devices', label: 'Cihaz & Oturumlar', icon: <Laptop className="w-4 h-4" /> },
    { id: 'settings', label: 'Hesap Ayarları', icon: <Settings className="w-4 h-4" /> },
  ]

  const handleAccountDelete = () => {
    setDeleteModalOpen(false)
    setDeleteConfirmText('')
    setDeleteKvkkChecked(false)
    setRole('guest')
    showToast('KVKK kapsamında hesap silme talebiniz demo modunda işlendi.', 'info')
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Profile Header Card */}
      <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl ${
              role === 'vip'
                ? 'bg-[#F5B841] text-[#08080C]'
                : 'bg-[#FF2E54]/20 text-[#FF2E54] border border-[#FF2E54]/30'
            }`}
          >
            {user?.avatarInitials}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-xl text-[#F8FAFC]">{user?.name}</h1>
              {role === 'vip' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                  <Crown className="w-3 h-3" />
                  VIP
                </span>
              )}
            </div>
            <div className="text-sm text-[#94A3B8] mt-0.5">{user?.email}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.08)] flex items-center gap-3">
            <Coins className="w-5 h-5 text-[#F5B841]" />
            <div>
              <div className="text-xs text-[#64748B]">Toplam Bakiye</div>
              <div className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                {totalCoins} Coin{' '}
                <span className="text-[11px] font-normal text-[#94A3B8]">
                  ({paidCoins} Paid · {bonusCoins} Bonus)
                </span>
              </div>
            </div>
          </div>
          <Link
            to="/magaza"
            className="h-11 px-5 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center transition-colors"
          >
            Coin Yükle / VIP
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-[rgba(255,255,255,0.08)] pb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => selectTab(tab.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]'
                : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111118]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: İzleme Geçmişi */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {historyItems.length === 0 ? (
            <EmptyState
              title="Henüz izleme geçmişin yok"
              description="Keşfet sayfasından dilediğin kısa diziyi açarak izlemeye başlayabilirsin."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {historyItems.map(({ drama, episode, progressPercent, updatedAt }) => (
                <Link
                  key={drama.id}
                  to={`/izle/${drama.slug}/${episode}`}
                  className="group p-4 rounded-2xl bg-[#111118] hover:bg-[#171721] border border-[rgba(255,255,255,0.08)] flex items-center gap-4 transition-colors"
                >
                  <div className="relative w-16 aspect-[9/16] rounded-lg overflow-hidden shrink-0">
                    <img
                      src={drama.posterUrl}
                      alt={drama.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm text-[#F8FAFC] truncate">
                        {drama.title}
                      </h3>
                      <span className="text-[11px] text-[#64748B] shrink-0">{updatedAt}</span>
                    </div>
                    <div className="text-xs text-[#94A3B8] tabular-nums">
                      {episode}. Bölüm · %{progressPercent} tamamlandı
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
          )}
        </div>
      )}

      {/* TAB 2: Favorilerim */}
      {activeTab === 'favorites' && (
        <div>
          {favoriteDramas.length === 0 ? (
            <EmptyState
              title="Listen şu an boş"
              description="Beğendiğin dizileri '+' butonuna basarak listene ekleyebilir, dilediğin zaman buradan erişebilirsin."
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-5">
              {favoriteDramas.map((drama) => (
                <DramaCard key={drama.id} drama={drama} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Coin İşlem Geçmişi (Mobile Cards + Desktop Ledger Table) */}
      {activeTab === 'ledger' && (
        <div className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden">
          <div className="md:hidden divide-y divide-[rgba(255,255,255,0.06)]">
            {ledger.map((row) => (
              <div key={row.id} className="p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F8FAFC]">{row.type}</span>
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      row.amount > 0 ? 'text-[#10B981]' : 'text-[#F8FAFC]'
                    }`}
                  >
                    {row.amount > 0 ? `+${row.amount}` : row.amount} Coin
                  </span>
                </div>
                <div className="text-xs text-[#94A3B8]">{row.description}</div>
                <div className="flex items-center justify-between pt-1 text-[11px] text-[#64748B]">
                  <span className="tabular-nums">{row.date}</span>
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${
                      row.coinBucket === 'Bonus'
                        ? 'bg-[#F5B841]/15 text-[#F5B841]'
                        : 'bg-[#1F1F2E] text-[#F8FAFC]'
                    }`}
                  >
                    {row.coinBucket}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.08)] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] bg-[#08080C]/50">
                  <th className="py-3.5 px-5">Tarih</th>
                  <th className="py-3.5 px-5">İşlem Tipi</th>
                  <th className="py-3.5 px-5">Açıklama</th>
                  <th className="py-3.5 px-5">Bakiye Tipi</th>
                  <th className="py-3.5 px-5 text-right">Tutar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(255,255,255,0.06)] text-sm">
                {ledger.map((row) => (
                  <tr key={row.id} className="hover:bg-[#171721]/60 transition-colors">
                    <td className="py-3.5 px-5 text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#F8FAFC] whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="py-3.5 px-5 text-[#94A3B8]">{row.description}</td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          row.coinBucket === 'Bonus'
                            ? 'bg-[#F5B841]/15 text-[#F5B841]'
                            : 'bg-[#1F1F2E] text-[#F8FAFC]'
                        }`}
                      >
                        {row.coinBucket === 'Bonus' ? 'Bonus' : 'Paid'}
                      </span>
                    </td>
                    <td
                      className={`py-3.5 px-5 text-right font-bold tabular-nums whitespace-nowrap ${
                        row.amount > 0 ? 'text-[#10B981]' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {row.amount > 0 ? `+${row.amount}` : row.amount} Coin
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3.5: Faturalar & Abonelik Yönetimi */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          {/* Active Subscription Card */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Crown
                  className={`w-5 h-5 ${
                    vipSubscription.active || role === 'vip' ? 'text-[#F5B841]' : 'text-[#64748B]'
                  }`}
                />
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                  {vipSubscription.active || role === 'vip'
                    ? vipSubscription.planName
                    : 'Standart Üyelik (VIP Aktif Değil)'}
                </h3>
                {(vipSubscription.active || role === 'vip') && (
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30">
                    Aktif
                  </span>
                )}
              </div>

              {vipSubscription.active || role === 'vip' ? (
                <p className="text-sm text-[#94A3B8] tabular-nums">
                  Sonraki yenileme tarihi:{' '}
                  <strong className="text-[#F8FAFC]">{vipSubscription.renewalDate}</strong> ·
                  Dönem tutarı:{' '}
                  <strong className="text-[#F8FAFC]">
                    ₺{vipSubscription.priceTry.toFixed(2).replace('.', ',')}
                  </strong>
                </p>
              ) : (
                <p className="text-sm text-[#94A3B8]">
                  VIP’ye geçerek tüm kilitli bölümlere sınırsız erişebilir ve her ay Bonus Coin
                  kazanabilirsin.
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {vipSubscription.active || role === 'vip' ? (
                <button
                  type="button"
                  onClick={cancelVipSubscription}
                  className="h-10 px-4 rounded-xl bg-[#EF4444]/12 hover:bg-[#EF4444] text-[#EF4444] hover:text-white border border-[#EF4444]/30 text-xs font-semibold transition-colors"
                >
                  Aboneliği İptal Et
                </button>
              ) : (
                <Link
                  to="/magaza#vip"
                  className="h-10 px-5 rounded-xl bg-[#F5B841] hover:bg-[#E5A730] text-[#08080C] text-xs font-bold inline-flex items-center transition-colors"
                >
                  VIP Planları İncele
                </Link>
              )}
            </div>
          </div>

          {/* Invoices Table */}
          <div className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden">
            <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-[#F8FAFC]">
                Geçmiş Ödeme Makbuzları
              </h3>
              <span className="text-xs text-[#64748B] tabular-nums">{invoices.length} Kayıt</span>
            </div>
            <div className="md:hidden divide-y divide-[rgba(255,255,255,0.06)]">
              {invoices.map((inv) => (
                <div key={inv.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#F8FAFC] tabular-nums">
                      {inv.id}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#10B981]/15 text-[#10B981]">
                      {inv.status}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#F8FAFC]">{inv.itemName}</div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#64748B] tabular-nums">{inv.date}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                        ₺{inv.amountTry.toFixed(2).replace('.', ',')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`${inv.id} numaralı demo makbuz indirildi.`, 'info')
                        }
                        className="h-8 px-2.5 rounded-lg bg-[#171721] text-xs font-medium text-[#94A3B8] border border-[rgba(255,255,255,0.08)] inline-flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        PDF
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.08)] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] bg-[#08080C]/50">
                    <th className="py-3.5 px-5">Fatura No</th>
                    <th className="py-3.5 px-5">Tarih</th>
                    <th className="py-3.5 px-5">Açıklama</th>
                    <th className="py-3.5 px-5">Ödeme Yöntemi</th>
                    <th className="py-3.5 px-5">Durum</th>
                    <th className="py-3.5 px-5 text-right">Tutar</th>
                    <th className="py-3.5 px-5 text-right">Makbuz</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(255,255,255,0.06)] text-sm">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-[#171721]/60 transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs text-[#F8FAFC] tabular-nums whitespace-nowrap">
                        {inv.id}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
                        {inv.date}
                      </td>
                      <td className="py-3.5 px-5 text-[#F8FAFC] font-medium">{inv.itemName}</td>
                      <td className="py-3.5 px-5 text-xs text-[#94A3B8] whitespace-nowrap">
                        {inv.paymentMethod}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#10B981]/15 text-[#10B981]">
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right font-bold text-[#F8FAFC] tabular-nums whitespace-nowrap">
                        ₺{inv.amountTry.toFixed(2).replace('.', ',')}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            showToast(`${inv.id} numaralı demo makbuz indirildi.`, 'info')
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(255,255,255,0.08)]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Cihaz & Oturumlar */}
      {activeTab === 'devices' && (
        <div className="space-y-3">
          {devices.map((dev) => (
            <div
              key={dev.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#171721] flex items-center justify-center text-[#94A3B8]">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                    {dev.device}
                    {dev.current && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#10B981]/15 text-[#10B981]">
                        Bu Cihaz
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {dev.browser} · {dev.location} · {dev.lastActive}
                  </div>
                </div>
              </div>

              {!dev.current && (
                <button
                  type="button"
                  onClick={() => revokeDevice(dev.id)}
                  className="px-3.5 py-2 rounded-lg bg-[#171721] hover:bg-[#EF4444]/15 hover:text-[#EF4444] text-xs font-medium text-[#94A3B8] border border-[rgba(255,255,255,0.08)] transition-colors"
                >
                  Oturumu Sonlandır
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: Hesap Ayarları + KVKK Account Deletion */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-4">
            <h3 className="font-display font-bold text-base text-[#F8FAFC]">Profil Bilgileri</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-[#64748B] mb-1">Ad Soyad</label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full h-10 px-3.5 rounded-lg bg-[#08080C] border border-[rgba(255,255,255,0.08)] text-sm text-[#F8FAFC]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#64748B] mb-1">E-posta</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  disabled
                  className="w-full h-10 px-3.5 rounded-lg bg-[#08080C]/60 border border-[rgba(255,255,255,0.06)] text-sm text-[#64748B]"
                />
              </div>
              <button
                type="button"
                onClick={() => showToast('Profil tercihleriniz kaydedildi.', 'success')}
                className="h-10 px-5 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] text-sm font-medium text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] transition-colors"
              >
                Değişiklikleri Kaydet
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#111118] border border-[#EF4444]/25 space-y-4">
            <div className="flex items-center gap-2 text-[#EF4444]">
              <Trash2 className="w-5 h-5" />
              <h3 className="font-display font-bold text-base">Hesabı Kalıcı Olarak Sil (KVKK)</h3>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              6698 sayılı KVKK kapsamında kişisel verilerinizin ve izleme geçmişinizin kalıcı
              olarak silinmesini talep edebilirsiniz. Kullanılmamış Coin bakiyesi ve aktif VIP
              hakları silme sonrası geri alınamaz.
            </p>
            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="h-10 px-5 rounded-lg bg-[#EF4444]/15 hover:bg-[#EF4444] text-[#EF4444] hover:text-white border border-[#EF4444]/35 text-sm font-semibold transition-colors"
            >
              Hesabımı Sil
            </button>
          </div>
        </div>
      )}

      {/* KVKK Account Deletion Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#111118] border border-[#EF4444]/35 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.08)]">
              <div className="flex items-center gap-2 text-[#EF4444] font-display font-bold text-base">
                <AlertTriangle className="w-5 h-5" />
                Hesap Silme Onayı
              </div>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Bu işlem geri alınamaz. 6698 sayılı KVKK’nın 7. maddesi uyarınca tüm profil
                bilgileriniz, favorileriniz ve kalan{' '}
                <strong className="text-[#F8FAFC]">{totalCoins} Coin</strong> bakiyeniz kalıcı
                olarak silinecektir.
              </p>

              <label className="flex items-start gap-2.5 text-xs text-[#94A3B8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={deleteKvkkChecked}
                  onChange={(e) => setDeleteKvkkChecked(e.target.checked)}
                  className="mt-0.5 accent-[#EF4444]"
                />
                <span>
                  KVKK kapsamındaki silme sonuçlarını ve bakiyemin iptal edileceğini okudum,
                  onaylıyorum.
                </span>
              </label>

              <div>
                <label className="block text-xs text-[#64748B] mb-1.5">
                  Onaylamak için aşağıya <strong className="text-[#F8FAFC]">SİL</strong> yazın
                </label>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="SİL"
                  className="w-full h-10 px-3 rounded-lg bg-[#08080C] border border-[rgba(255,255,255,0.12)] text-sm text-[#F8FAFC]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(false)}
                  className="flex-1 h-10 rounded-xl bg-[#171721] text-sm font-medium text-[#F8FAFC]"
                >
                  İptal
                </button>
                <button
                  type="button"
                  disabled={!deleteKvkkChecked || deleteConfirmText.trim().toUpperCase() !== 'SİL'}
                  onClick={handleAccountDelete}
                  className="flex-1 h-10 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-40 text-white text-sm font-semibold transition-colors"
                >
                  Kalıcı Olarak Sil
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
