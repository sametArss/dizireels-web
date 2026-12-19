import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  Coins,
  Crown,
  Info,
  Lock,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react'
import { COIN_PACKAGES, VIP_PLANS } from '../../catalog/data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'

export const CheckoutPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { completeDemoCheckout, failDemoCheckout } = useApp()

  const typeParam = searchParams.get('type') === 'vip' ? 'vip' : 'coin'
  const idParam = searchParams.get('id')

  const selectedPkg =
    COIN_PACKAGES.find((p) => p.id === idParam) || COIN_PACKAGES[1]
  const selectedVip =
    VIP_PLANS.find((v) => v.id === idParam) || VIP_PLANS[1]

  const isVip = typeParam === 'vip'
  const itemName = isVip ? selectedVip.name : selectedPkg.name
  const totalTry = isVip ? selectedVip.priceTry : selectedPkg.priceTry
  const subtotalTry = totalTry / 1.2
  const kdvTry = totalTry - subtotalTry

  const [cardHolder, setCardHolder] = useState('SAMET YILMAZ')
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242')
  const [expiry, setExpiry] = useState('12/29')
  const [cvc, setCvc] = useState('424')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [formError, setFormError] = useState('')
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false)

  const formatTry = (val: number) => `₺${val.toFixed(2).replace('.', ',')}`

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    const grouped = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
    setCardNumber(grouped)
  }

  const validateBeforeAction = () => {
    if (!termsAccepted) {
      setFormError(
        'Devam etmek için KVKK Aydınlatma Metni ve Mesafeli Satış Sözleşmesini onaylamalısınız.'
      )
      return false
    }
    if (cardHolder.trim().length < 3 || cardNumber.replace(/\s/g, '').length < 16) {
      setFormError('Lütfen demo kart bilgilerini eksiksiz doldurun.')
      return false
    }
    setFormError('')
    return true
  }

  const handleSuccessPayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateBeforeAction()) return

    const last4 = cardNumber.replace(/\s/g, '').slice(-4) || '4242'
    completeDemoCheckout({
      kind: isVip ? 'vip' : 'coin',
      itemName,
      amountTry: totalTry,
      paidCoins: isVip ? 0 : selectedPkg.paidCoins,
      bonusCoins: isVip ? 0 : selectedPkg.bonusCoins,
      cardLast4: last4,
    })
    navigate('/odeme/basarili')
  }

  const handleSimulateFailure = () => {
    if (!validateBeforeAction()) return

    failDemoCheckout({
      kind: isVip ? 'vip' : 'coin',
      itemName,
      amountTry: totalTry,
      errorReason:
        '3D Secure doğrulaması tamamlanamadı veya demo kart bakiyesi yetersiz (Simülasyon Hata Kodu: DR-3DS-402).',
    })
    navigate('/odeme/basarisiz')
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            to="/magaza"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Mağazaya Dön
          </Link>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
            Güvenli Web Ödeme
          </h1>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F59E0B]/12 border border-[#F59E0B]/35 text-xs font-semibold text-[#FCD34D]">
          <Info className="w-3.5 h-3.5" />
          Demo / Test Ödeme Modu
        </span>
      </div>

      <form
        onSubmit={handleSuccessPayment}
        className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start"
      >
        {/* MOBILE COLLAPSIBLE ORDER SUMMARY AT TOP (< lg) */}
        <div className="lg:hidden rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.1)] overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((o) => !o)}
            className="w-full px-4 py-3.5 min-h-[52px] flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold text-[#94A3B8]">Sipariş Özeti</span>
              <ChevronDown
                className={`w-4 h-4 text-[#FF2E54] transition-transform ${
                  mobileSummaryOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            <span className="font-display font-extrabold text-lg text-[#F8FAFC] tabular-nums shrink-0">
              {formatTry(totalTry)}
            </span>
          </button>

          {mobileSummaryOpen && (
            <div className="px-4 pb-4 pt-2 border-t border-[rgba(255,255,255,0.08)] space-y-2 text-xs">
              <div className="flex justify-between text-[#94A3B8]">
                <span>Ürün</span>
                <span className="text-[#F8FAFC] font-medium">{itemName}</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Ara Toplam</span>
                <span className="tabular-nums">{formatTry(subtotalTry)}</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>KDV (%20)</span>
                <span className="tabular-nums">{formatTry(kdvTry)}</span>
              </div>
            </div>
          )}
        </div>

        {/* LEFT COLUMN: Product Summary + Payment Form */}
        <div className="space-y-6">
          {/* Selected Plan / Package Card */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  isVip
                    ? 'bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30'
                    : 'bg-[#FF2E54]/15 text-[#FF2E54] border border-[#FF2E54]/30'
                }`}
              >
                {isVip ? <Crown className="w-6 h-6" /> : <Coins className="w-6 h-6 text-[#F5B841]" />}
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {isVip ? 'VIP Abonelik Planı' : 'Seçilen Coin Paketi'}
                </div>
                <div className="font-display font-bold text-lg text-[#F8FAFC]">{itemName}</div>
                {!isVip ? (
                  <div className="text-xs text-[#94A3B8] tabular-nums mt-0.5">
                    {selectedPkg.paidCoins} Ücretli Coin +{' '}
                    <span className="text-[#F5B841] font-semibold">
                      {selectedPkg.bonusCoins} Bonus Coin
                    </span>
                  </div>
                ) : (
                  <div className="text-xs text-[#94A3B8] mt-0.5">
                    Sınırsız erişim · Reklamsız 1080p · İstediğin zaman iptal
                  </div>
                )}
              </div>
            </div>

            <Link
              to="/magaza"
              className="text-xs font-semibold text-[#FF2E54] hover:underline shrink-0"
            >
              Paketi Değiştir
            </Link>
          </div>

          {/* Payment Form */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#FF2E54]" />
                <h2 className="font-display font-bold text-base text-[#F8FAFC]">
                  Kart Bilgileri (Önizleme)
                </h2>
              </div>
              <span className="text-[11px] font-medium text-[#64748B]">
                Gerçek tahsilat yapılmaz
              </span>
            </div>

            {/* Demo Visual Card Preview */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#1B1B29] via-[#14141F] to-[#0B0B12] border border-[rgba(255,255,255,0.12)] flex flex-col justify-between h-40 max-w-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#F5B841]">
                  DiziReels Demo Card
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-semibold text-white">
                  TEST
                </span>
              </div>
              <div className="font-mono text-lg tracking-[0.18em] text-[#F8FAFC] tabular-nums">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span className="uppercase truncate max-w-[190px]">
                  {cardHolder || 'KART SAHİBİ'}
                </span>
                <span className="tabular-nums">{expiry || 'AA/YY'}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Kart Üzerindeki İsim
                </label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Kart Numarası
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] tabular-nums outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Son Kullanma Tarihi
                </label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                  placeholder="AA/YY"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] tabular-nums outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  CVC / CVV
                </label>
                <input
                  type="text"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="424"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] tabular-nums outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Order Summary & Legal Consent */}
        <aside className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.1)] space-y-5 lg:sticky lg:top-24">
          <h2 className="font-display font-bold text-lg text-[#F8FAFC]">Sipariş Özeti</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#94A3B8]">
              <span>Ürün</span>
              <span className="text-[#F8FAFC] font-medium text-right">{itemName}</span>
            </div>
            <div className="flex justify-between text-[#94A3B8]">
              <span>Ara Toplam</span>
              <span className="tabular-nums">{formatTry(subtotalTry)}</span>
            </div>
            <div className="flex justify-between text-[#94A3B8]">
              <span>KDV (%20)</span>
              <span className="tabular-nums">{formatTry(kdvTry)}</span>
            </div>
            <div className="pt-3 border-t border-[rgba(255,255,255,0.08)] flex justify-between items-baseline">
              <span className="font-semibold text-[#F8FAFC]">Toplam Tutar</span>
              <span className="font-display font-extrabold text-2xl text-[#F8FAFC] tabular-nums">
                {formatTry(totalTry)}
              </span>
            </div>
          </div>

          {/* KVKK + Mesafeli Satış Sözleşmesi */}
          <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.08)] text-xs text-[#94A3B8] cursor-pointer leading-relaxed">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-0.5 accent-[#FF2E54]"
            />
            <span>
              <Link to="/yasal/kvkk" className="text-[#F8FAFC] underline hover:text-[#FF2E54]">
                KVKK Aydınlatma Metni
              </Link>
              ’ni ve{' '}
              <Link to="/yasal/kosullar" className="text-[#F8FAFC] underline hover:text-[#FF2E54]">
                Mesafeli Satış Sözleşmesi
              </Link>
              ’ni okudum, onaylıyorum.
            </span>
          </label>

          {formError && (
            <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
              {formError}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#FF2E54]/15"
            >
              <Lock className="w-4 h-4" />
              Ödemeyi Tamamla (Demo)
            </button>

            <button
              type="button"
              onClick={handleSimulateFailure}
              className="w-full h-10 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(255,255,255,0.08)] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B]" />
              Hatalı Ödeme Simüle Et (/odeme/basarisiz)
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-[#64748B] pt-1">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>256-bit SSL Şifreli Demo Ödeme Arayüzü</span>
          </div>
        </aside>
      </form>
    </div>
  )
}
