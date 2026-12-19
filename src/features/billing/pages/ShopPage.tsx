import React from 'react'
import { Link } from 'react-router-dom'
import { Coins, Crown, Check, Sparkles, ArrowRight } from 'lucide-react'
import { COIN_PACKAGES, VIP_PLANS } from '../../catalog/data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'

export const ShopPage: React.FC = () => {
  const { role, paidCoins, bonusCoins, totalCoins } = useApp()

  const formatTry = (val: number) => `₺${val.toFixed(2).replace('.', ',')}`

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header + Wallet Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6 items-stretch">
        <div className="flex flex-col justify-center space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B841]">
            <Crown className="w-4 h-4" />
            DiziReels Mağaza
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
            Coin Paketleri &amp; VIP Üyelik
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
            Bölümleri tek tek açmak için avantajlı Coin paketlerinden seç veya VIP’ye geçerek tüm
            platformu sınırsız ve reklamsız izle.
          </p>
        </div>

        {/* Wallet Summary Card */}
        <div className="p-6 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.1)] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Cüzdan Özeti
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                role === 'vip'
                  ? 'bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30'
                  : role === 'admin'
                  ? 'bg-[#FF2E54]/15 text-[#FF2E54] border border-[#FF2E54]/30'
                  : 'bg-[#171721] text-[#94A3B8] border border-[rgba(255,255,255,0.08)]'
              }`}
            >
              {role === 'vip'
                ? 'VIP Aktif'
                : role === 'admin'
                ? 'Admin'
                : role === 'guest'
                ? 'Misafir'
                : 'Standart Üye'}
            </span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <Coins className="w-7 h-7 text-[#F5B841] self-center" />
            <span className="font-display font-extrabold text-4xl text-[#F8FAFC] tabular-nums">
              {role === 'guest' ? 0 : totalCoins}
            </span>
            <span className="text-sm text-[#94A3B8]">Toplam Coin</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[rgba(255,255,255,0.08)]">
            <div className="p-3 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)]">
              <div className="text-[11px] text-[#64748B]">Ücretli Coin (Paid)</div>
              <div className="text-lg font-bold text-[#F8FAFC] tabular-nums mt-0.5">
                {role === 'guest' ? 0 : paidCoins}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#171721] border border-[rgba(245,184,65,0.18)]">
              <div className="text-[11px] text-[#F5B841]">Bonus Coin</div>
              <div className="text-lg font-bold text-[#F5B841] tabular-nums mt-0.5">
                {role === 'guest' ? 0 : bonusCoins}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coin Packages Grid */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">Coin Paketleri</h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Bölüm açarken önce Bonus Coin bakiyeniz otomatik olarak kullanılır.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COIN_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative p-6 rounded-2xl flex flex-col justify-between gap-6 border transition-all duration-200 ${
                pkg.popular
                  ? 'bg-[#171721] border-[#F5B841]/60 shadow-xl'
                  : 'bg-[#111118] border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)]'
              }`}
            >
              {pkg.tag && (
                <span
                  className={`absolute -top-3 left-5 px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                    pkg.popular
                      ? 'bg-[#F5B841] text-[#08080C]'
                      : 'bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]'
                  }`}
                >
                  {pkg.tag}
                </span>
              )}

              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#94A3B8]">{pkg.name}</div>

                <div>
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-[#F5B841]" />
                    <span className="font-display font-extrabold text-3xl text-[#F8FAFC] tabular-nums">
                      {pkg.paidCoins}
                    </span>
                    <span className="text-xs text-[#94A3B8]">Coin</span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F5B841]/12 text-[#F5B841] text-xs font-semibold tabular-nums">
                    <Sparkles className="w-3 h-3" />
                    +{pkg.bonusCoins} Bonus Coin (%{pkg.bonusPercent})
                  </div>
                </div>

                <div className="text-xs text-[#64748B] tabular-nums">
                  Toplam <strong className="text-[#F8FAFC]">{pkg.paidCoins + pkg.bonusCoins}</strong>{' '}
                  Coin · ~{Math.floor((pkg.paidCoins + pkg.bonusCoins) / 15)} Bölüm
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                <div className="font-display font-bold text-2xl text-[#F8FAFC] tabular-nums">
                  {formatTry(pkg.priceTry)}
                </div>
                <Link
                  to={`/odeme?type=coin&id=${pkg.id}`}
                  className={`w-full h-11 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    pkg.popular
                      ? 'bg-[#F5B841] hover:bg-[#E5A730] text-[#08080C] font-bold'
                      : 'bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]'
                  }`}
                >
                  Satın Al
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIP Subscription Comparison */}
      <section id="vip" className="space-y-5">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">VIP Abonelik Planları</h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Tüm kilitli dizilere sınırsız erişim, erken izleme ve her ay hediye Bonus Coin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {VIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-7 rounded-2xl border flex flex-col justify-between gap-6 ${
                plan.highlight
                  ? 'bg-[#171721] border-[#F5B841]/55'
                  : 'bg-[#111118] border-[rgba(255,255,255,0.08)]'
              }`}
            >
              {plan.savingsPercent && (
                <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-bold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30">
                  %{plan.savingsPercent} Tasarruf
                </span>
              )}

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2">
                  <Crown className="w-5 h-5 text-[#F5B841]" />
                  <h3 className="font-display font-bold text-xl text-[#F8FAFC]">{plan.name}</h3>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-4xl text-[#F8FAFC] tabular-nums">
                    {formatTry(plan.priceTry)}
                  </span>
                  <span className="text-sm text-[#94A3B8]">
                    / {plan.period === 'yearly' ? 'Yıl' : 'Ay'}
                  </span>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/odeme?type=vip&id=${plan.id}`}
                className={`w-full h-12 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                  plan.highlight
                    ? 'bg-[#F5B841] hover:bg-[#E5A730] text-[#08080C]'
                    : 'bg-[#FF2E54] hover:bg-[#E11D48] text-white'
                }`}
              >
                {plan.period === 'yearly' ? 'Yıllık VIP’ye Geç' : 'Aylık VIP’ye Geç'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
