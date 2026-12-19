import React, { useState } from 'react'
import { Plus, ShieldAlert, X, Coins, RotateCcw } from 'lucide-react'
import { useApp } from '../../../shared/context/AppContext'

export const AdminSalesPage: React.FC = () => {
  const { adminAuditLog, addAdminSupportAction } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [actionType, setActionType] = useState<'Manuel Coin Destek' | 'İade'>(
    'Manuel Coin Destek'
  )
  const [userEmail, setUserEmail] = useState('')
  const [coinBucket, setCoinBucket] = useState<'Paid' | 'Bonus'>('Bonus')
  const [coinDelta, setCoinDelta] = useState('50')
  const [refundTry, setRefundTry] = useState('149.90')
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userEmail.includes('@')) {
      setError('Lütfen geçerli bir kullanıcı e-posta adresi girin.')
      return
    }
    if (reason.trim().length < 8) {
      setError('Denetim zorunluluğu: Lütfen en az 8 karakterli açıklayıcı bir neden girin.')
      return
    }

    if (actionType === 'Manuel Coin Destek') {
      addAdminSupportAction({
        userEmail: userEmail.trim(),
        actionType: 'Manuel Coin Destek',
        coinBucket,
        coinDelta: parseInt(coinDelta, 10) || 50,
        reason: reason.trim(),
        status: 'Onaylandı',
      })
    } else {
      addAdminSupportAction({
        userEmail: userEmail.trim(),
        actionType: 'İade',
        amountTry: -(parseFloat(refundTry) || 149.9),
        reason: reason.trim(),
        status: 'İade Edildi',
      })
    }

    setModalOpen(false)
    setUserEmail('')
    setReason('')
    setError('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#F5B841]">
            Finans &amp; Destek Denetim Günlüğü
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC] mt-1">
            Satışlar, İadeler &amp; Manuel Coin Destek
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="h-11 px-5 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Manuel Coin / İade Kaydı Oluştur
        </button>
      </div>

      {/* Audit Notice */}
      <div className="p-4 rounded-xl bg-[#111118] border border-[rgba(245,184,65,0.25)] flex items-center gap-3 text-xs text-[#94A3B8]">
        <ShieldAlert className="w-4 h-4 text-[#F5B841] shrink-0" />
        <span>
          Tüm manuel Coin yükleme ve iade işlemleri operatör kimliği, zaman damgası ve{' '}
          <strong className="text-[#F8FAFC]">zorunlu neden açıklaması</strong> ile kalıcı Audit
          Log tablosuna kaydedilir.
        </span>
      </div>

      {/* Audit Log: Mobile Cards (< md) + Desktop Table (md+) */}
      <div className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden">
        <div className="md:hidden divide-y divide-[rgba(255,255,255,0.06)]">
          {adminAuditLog.map((row) => (
            <div key={row.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#F8FAFC] tabular-nums">
                  {row.id}
                </span>
                <span className="text-[11px] text-[#64748B] tabular-nums">{row.date}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#F8FAFC] truncate">{row.userEmail}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#171721] text-[#F5B841] shrink-0">
                  {row.actionType}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{row.reason}</p>
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-[#64748B] truncate">{row.operator}</span>
                <span className="font-bold text-[#F8FAFC] tabular-nums shrink-0">
                  {row.amountTry !== undefined
                    ? `${row.amountTry < 0 ? '-' : ''}₺${Math.abs(row.amountTry)
                        .toFixed(2)
                        .replace('.', ',')}`
                    : row.coinDelta !== undefined
                    ? `+${row.coinDelta} ${row.coinBucket} Coin`
                    : ''}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] bg-[#08080C]/50">
                <th className="py-3.5 px-5">Kayıt ID / Tarih</th>
                <th className="py-3.5 px-4">Kullanıcı</th>
                <th className="py-3.5 px-4">İşlem Tipi</th>
                <th className="py-3.5 px-4">Tutar / Coin</th>
                <th className="py-3.5 px-4">Operatör</th>
                <th className="py-3.5 px-4">Neden (Audit Log)</th>
                <th className="py-3.5 px-5 text-right">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.06)] text-sm">
              {adminAuditLog.map((row) => (
                <tr key={row.id} className="hover:bg-[#171721]/60 transition-colors">
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <div className="font-mono text-xs font-semibold text-[#F8FAFC] tabular-nums">
                      {row.id}
                    </div>
                    <div className="text-[11px] text-[#64748B] tabular-nums">{row.date}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#F8FAFC] whitespace-nowrap">
                    {row.userEmail}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        row.actionType === 'İade'
                          ? 'bg-[#EF4444]/15 text-[#EF4444]'
                          : row.actionType === 'Manuel Coin Destek'
                          ? 'bg-[#8B5CF6]/20 text-[#C4B5FD]'
                          : row.actionType === 'VIP Abonelik'
                          ? 'bg-[#F5B841]/15 text-[#F5B841]'
                          : 'bg-[#10B981]/15 text-[#10B981]'
                      }`}
                    >
                      {row.actionType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold tabular-nums whitespace-nowrap">
                    {row.amountTry !== undefined && (
                      <div className={row.amountTry < 0 ? 'text-[#EF4444]' : 'text-[#F8FAFC]'}>
                        {row.amountTry < 0 ? '-' : ''}₺
                        {Math.abs(row.amountTry).toFixed(2).replace('.', ',')}
                      </div>
                    )}
                    {row.coinDelta !== undefined && (
                      <div className="text-xs text-[#F5B841]">
                        +{row.coinDelta} {row.coinBucket} Coin
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#94A3B8] whitespace-nowrap">
                    {row.operator}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#94A3B8] max-w-xs">{row.reason}</td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        row.status === 'İade Edildi'
                          ? 'bg-[#EF4444]/12 text-[#FCA5A5]'
                          : 'bg-[#10B981]/12 text-[#10B981]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Coin Support / Refund Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.14)] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.08)]">
              <h3 className="font-display font-bold text-base text-[#F8FAFC]">
                Manuel Destek / İade İşlemi
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Action Type Toggle */}
              <div className="grid grid-cols-2 gap-2 bg-[#08080C] p-1 rounded-xl border border-[rgba(255,255,255,0.08)]">
                <button
                  type="button"
                  onClick={() => setActionType('Manuel Coin Destek')}
                  className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                    actionType === 'Manuel Coin Destek'
                      ? 'bg-[#8B5CF6] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Coins className="w-3.5 h-3.5" />
                  Manuel Coin Destek
                </button>
                <button
                  type="button"
                  onClick={() => setActionType('İade')}
                  className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                    actionType === 'İade'
                      ? 'bg-[#EF4444] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ödeme İadesi
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Kullanıcı E-posta *
                </label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="kullanici@ornek.com"
                  className="w-full h-10 px-3 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54]"
                />
              </div>

              {actionType === 'Manuel Coin Destek' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                      Coin Tipi
                    </label>
                    <select
                      value={coinBucket}
                      onChange={(e) => setCoinBucket(e.target.value as 'Paid' | 'Bonus')}
                      className="w-full h-10 px-3 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none"
                    >
                      <option value="Bonus">Bonus Coin</option>
                      <option value="Paid">Ücretli (Paid)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                      Coin Miktarı
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={coinDelta}
                      onChange={(e) => setCoinDelta(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] tabular-nums outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                    İade Tutarı (₺)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={1}
                    value={refundTry}
                    onChange={(e) => setRefundTry(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] tabular-nums outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  İşlem Nedeni / Destek Talep No (Zorunlu) *
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Örn: Destek #4510 — Bölüm oynatma hatası telafisi"
                  className="w-full p-3 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54] resize-none"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
                  {error}
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 h-10 rounded-xl bg-[#171721] text-sm font-medium text-[#94A3B8]"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
                >
                  Audit Log’a Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
