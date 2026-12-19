import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  KeyRound,
  ShieldAlert,
  Clapperboard,
  ServerCrash,
  Search,
  RefreshCw,
  ArrowLeft,
  Home,
  Headphones,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

interface ErrorShellProps {
  code: string
  icon: React.ReactNode
  title: string
  description: string
  accentClass: string
  children: React.ReactNode
}

const ErrorShell: React.FC<ErrorShellProps> = ({
  code,
  icon,
  title,
  description,
  accentClass,
  children,
}) => (
  <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center px-4 py-16">
    <div className="w-full max-w-lg text-center space-y-6 p-8 sm:p-10 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] shadow-2xl">
      <div
        className={`w-16 h-16 mx-auto rounded-2xl border flex items-center justify-center ${accentClass}`}
      >
        {icon}
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748B] tabular-nums">
          HATA KODU {code}
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
          {title}
        </h1>
        <p className="text-sm text-[#94A3B8] leading-relaxed">{description}</p>
      </div>

      <div className="pt-2">{children}</div>
    </div>
  </div>
)

export const UnauthorizedPage: React.FC = () => (
  <ErrorShell
    code="401"
    icon={<KeyRound className="w-7 h-7 text-[#F59E0B]" />}
    title="Oturum Gerekli / Süresi Doldu"
    description="Bu içeriğe erişmek için giriş yapmalısınız. Güvenliğiniz için oturumunuz sonlandırılmış olabilir."
    accentClass="bg-[#F59E0B]/10 border-[#F59E0B]/30"
  >
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <Link
        to="/giris"
        className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
      >
        Giriş Yap
      </Link>
      <Link
        to="/"
        className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
      >
        <Home className="w-4 h-4" />
        Ana Sayfaya Dön
      </Link>
    </div>
  </ErrorShell>
)

export const ForbiddenPage: React.FC = () => {
  const navigate = useNavigate()
  const { showToast } = useApp()

  return (
    <ErrorShell
      code="403"
      icon={<ShieldAlert className="w-7 h-7 text-[#EF4444]" />}
      title="Yetkisiz Erişim / Bölge Kısıtı"
      description="Bu sayfaya veya içeriğe erişim yetkiniz bulunmuyor (Yönetici izni veya bölge/lisans kısıtlaması)."
      accentClass="bg-[#EF4444]/10 border-[#EF4444]/30"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Geri Dön
        </button>
        <button
          type="button"
          onClick={() =>
            showToast('Destek ekibine ulaşın: destek@dizireels.tr', 'info')
          }
          className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Headphones className="w-4 h-4" />
          Destek ile İletişime Geç
        </button>
      </div>
    </ErrorShell>
  )
}

export const NotFoundPage: React.FC = () => {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(`/kesfet${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
  }

  return (
    <ErrorShell
      code="404"
      icon={<Clapperboard className="w-7 h-7 text-[#FF2E54]" />}
      title="Sayfa Bulunamadı"
      description="Aradığınız sahne kurguda kesilmiş olabilir. Aşağıdan başka bir dizi arayabilir veya Keşfet’e dönebilirsiniz."
      accentClass="bg-[#FF2E54]/10 border-[#FF2E54]/30"
    >
      <div className="space-y-4">
        <form onSubmit={handleSearch} className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Dizi veya kategori ara..."
            className="w-full h-11 pl-10 pr-24 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] text-xs font-semibold text-[#F8FAFC]"
          >
            Ara
          </button>
        </form>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
        >
          Keşfet’e Dön
        </Link>
      </div>
    </ErrorShell>
  )
}

export const ServerErrorPage: React.FC = () => (
  <ErrorShell
    code="500"
    icon={<ServerCrash className="w-7 h-7 text-[#EF4444]" />}
    title="Sunucu / Sistem Hatası"
    description="Geçici bir teknik sorun yaşıyoruz. Mühendislik ekibimiz otomatik olarak bilgilendirildi."
    accentClass="bg-[#EF4444]/10 border-[#EF4444]/30"
  >
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="w-full sm:w-auto h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Sayfayı Yenile
      </button>
      <Link
        to="/"
        className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.12)] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
      >
        <Home className="w-4 h-4" />
        Ana Sayfa
      </Link>
    </div>
  </ErrorShell>
)
