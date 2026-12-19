import React from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  XCircle,
  Play,
  Receipt,
  RotateCcw,
  Coins,
  Crown,
} from 'lucide-react'
import { useApp } from '../../../shared/context/AppContext'

export const CheckoutSuccessPage: React.FC = () => {
  const { lastCheckoutResult } = useApp()

  const order =
    lastCheckoutResult && lastCheckoutResult.status === 'success'
      ? lastCheckoutResult
      : {
          status: 'success' as const,
          orderId: 'DR-2026-88412',
          itemName: 'Binge Paketi',
          kind: 'coin' as const,
          paidCoins: 500,
          bonusCoins: 125,
          amountTry: 149.9,
          date: '19 Ara 2026',
        }

  const formatTry = (val: number) => `₺${val.toFixed(2).replace('.', ',')}`

  return (
    <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-lg p-8 sm:p-10 rounded-2xl bg-[#111118] border border-[#10B981]/30 shadow-2xl space-y-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#10B981]/15 border border-[#10B981]/35 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Ödeme Onaylandı (Demo)
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
            Siparişiniz Tamamlandı
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Bakiyeniz ve abonelik haklarınız DiziReels hesabınıza anında tanımlandı.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.08)] space-y-3 text-sm text-left">
          <div className="flex justify-between">
            <span className="text-[#64748B]">İşlem Numarası</span>
            <span className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
              {order.orderId}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Ürün</span>
            <span className="font-semibold text-[#F8FAFC]">{order.itemName}</span>
          </div>

          {order.kind === 'coin' ? (
            <div className="flex justify-between items-center">
              <span className="text-[#64748B]">Yüklenen Coin</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#F5B841] tabular-nums">
                <Coins className="w-4 h-4" />
                {order.paidCoins} Paid + {order.bonusCoins} Bonus
              </span>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <span className="text-[#64748B]">Üyelik Durumu</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#F5B841]">
                <Crown className="w-4 h-4" />
                VIP Aktif (+{order.bonusCoins} Bonus Coin)
              </span>
            </div>
          )}

          <div className="flex justify-between pt-3 border-t border-[rgba(255,255,255,0.08)]">
            <span className="text-[#94A3B8]">Toplam Tutar (KDV Dahil)</span>
            <span className="font-display font-bold text-base text-[#F8FAFC] tabular-nums">
              {formatTry(order.amountTry)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <Link
            to="/"
            className="w-full sm:w-auto flex-1 h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Play className="w-4 h-4 fill-white" />
            İzlemeye Dön
          </Link>
          <Link
            to="/profil?tab=billing"
            className="w-full sm:w-auto flex-1 h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Receipt className="w-4 h-4" />
            Faturalarıma Git
          </Link>
        </div>
      </div>
    </div>
  )
}

export const CheckoutFailedPage: React.FC = () => {
  const { lastCheckoutResult } = useApp()

  const order =
    lastCheckoutResult && lastCheckoutResult.status === 'failed'
      ? lastCheckoutResult
      : {
          status: 'failed' as const,
          orderId: 'DR-ERR-50412',
          itemName: 'Binge Paketi',
          kind: 'coin' as const,
          amountTry: 149.9,
          date: '19 Ara 2026',
          errorReason:
            '3D Secure doğrulaması tamamlanamadı veya demo kart reddedildi. Hesabınızdan herhangi bir çekim yapılmadı.',
        }

  return (
    <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-lg p-8 sm:p-10 rounded-2xl bg-[#111118] border border-[#EF4444]/35 shadow-2xl space-y-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#EF4444]/15 border border-[#EF4444]/35 flex items-center justify-center">
          <XCircle className="w-8 h-8 text-[#EF4444]" />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
            Ödeme Başarısız
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
            İşlem Tamamlanamadı
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Sipariş referansı:{' '}
            <span className="font-mono text-[#F8FAFC] tabular-nums">{order.orderId}</span>
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/25 text-xs text-[#FCA5A5] leading-relaxed text-left">
          <strong>Hata Nedeni:</strong> {order.errorReason}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <Link
            to="/odeme"
            className="w-full sm:w-auto flex-1 h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Tekrar Dene
          </Link>
          <Link
            to="/magaza"
            className="w-full sm:w-auto flex-1 h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center transition-colors"
          >
            Mağazaya Dön
          </Link>
        </div>
      </div>
    </div>
  )
}
