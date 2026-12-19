import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Wrench, RefreshCw, Home, CheckCircle2, Clock } from 'lucide-react'
import { BrandLogo } from '../../components/ui/BrandLogo'
import { useApp } from '../../context/AppContext'

export const MaintenancePage: React.FC = () => {
  const { showToast } = useApp()
  const [secondsLeft, setSecondsLeft] = useState(42 * 60 + 18)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const hrs = Math.floor(secondsLeft / 3600)
  const mins = Math.floor((secondsLeft % 3600) / 60)
  const secs = secondsLeft % 60
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`)

  return (
    <div className="min-h-screen bg-[#08080C] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-xl p-8 sm:p-10 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.1)] shadow-2xl text-center space-y-7">
        <div className="flex justify-center">
          <BrandLogo size="lg" />
        </div>

        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F59E0B]/12 border border-[#F59E0B]/30 flex items-center justify-center">
          <Wrench className="w-6 h-6 text-[#F59E0B]" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F59E0B]/15 text-[#F59E0B]">
            Planlı Bakım Çalışması
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
            Sahne Işıklarını Güncelliyoruz
          </h1>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Daha akıcı 1080p dikey video deneyimi için altyapımızda kısa süreli planlı bakım
            çalışması yapıyoruz. Coin bakiyeniz ve VIP haklarınız güvende.
          </p>
        </div>

        {/* Estimated Countdown */}
        <div className="p-4 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.08)] inline-flex flex-col items-center gap-1.5 min-w-[240px]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            <Clock className="w-3.5 h-3.5 text-[#FF2E54]" />
            Tahmini Dönüş Süresi
          </span>
          <div className="font-display font-extrabold text-3xl text-[#F8FAFC] tabular-nums tracking-wider">
            {pad(hrs)}:{pad(mins)}:{pad(secs)}
          </div>
        </div>

        {/* Service Status List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left text-xs">
          <div className="p-3 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between">
            <span className="text-[#94A3B8]">Video CDN</span>
            <span className="text-[#F59E0B] font-semibold">Güncelleniyor</span>
          </div>
          <div className="p-3 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between">
            <span className="text-[#94A3B8]">Cüzdan &amp; Coin</span>
            <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between">
            <span className="text-[#94A3B8]">Destek</span>
            <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => showToast('Sistem durumu kontrol edildi — Bakım devam ediyor.', 'info')}
            className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Durumu Kontrol Et
          </button>
          <Link
            to="/"
            className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  )
}
