import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  X,
  Compass,
  CheckCircle2,
} from 'lucide-react'
import { useApp, UserRole } from '../../../shared/context/AppContext'
import { useTour } from '../../../shared/context/TourContext'

interface TourStepConfig {
  step: number
  title: string
  role: UserRole
  roleLabel: string
  route: string
  description: string
}

const TOUR_STEPS: TourStepConfig[] = [
  {
    step: 1,
    title: 'Misafir — Ana Sayfa (Keşfet)',
    role: 'guest',
    roleLabel: 'Rol: Misafir',
    route: '/',
    description:
      'Giriş yapmamış kullanıcının karşılaştığı ilk vitrin ekranı. DiziReels koyu sinematik tema dili (#08080C), tam genişlikte hero banner ve 9:16 dikey afiş gridleriyle yüksek dönüşümlü keşif deneyimi sunar.',
  },
  {
    step: 2,
    title: 'Giriş Yapmadan Korumalı Erişim (401)',
    role: 'guest',
    roleLabel: 'Rol: Misafir',
    route: '/401',
    description:
      'Misafir bir kullanıcı oturum gerektiren korumalı bir akışa veya süresi dolmuş bir oturuma denk geldiğinde sistem net bir 401 ekranı ile yönlendirme yapar ve doğrudan giriş ekranına köprü kurar.',
  },
  {
    step: 3,
    title: 'Giriş & Kayıt Deneyimi',
    role: 'guest',
    roleLabel: 'Rol: Misafir',
    route: '/giris',
    description:
      'Split-screen sinematik kimlik doğrulama tasarımı. E-posta/şifre, Google ve Apple ile tek tıkla giriş seçenekleri ile 6698 sayılı KVKK onaylı kayıt ve şifre sıfırlama akışlarını barındırır.',
  },
  {
    step: 4,
    title: 'Üye Olarak Katalog & Hızlı Arama',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/kesfet',
    description:
      'Tur kullanıcıyı otomatik olarak Standart Üye rolüne geçirdi. Tür, erişim modeli (Ücretsiz / VIP / Coin) ve şeffaf AI Üretimi filtrelerinin yanı sıra her ekrandan Ctrl+K ile hızlı arama yapılabilir.',
  },
  {
    step: 5,
    title: 'Dizi Detay & Bölüm Kilidi Mimarisi',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/dizi/bogazin-varisi',
    description:
      'Geniş arka planlı detay sayfasında yaş sınırı, puan, oyuncu kadrosu ve şeffaf AI/Original etiketleri yer alır. 60 bölümlük yapıda ilk 5 bölüm ücretsiz kanca olarak sunulur, devamı 15 Coin veya VIP ile açılır.',
  },
  {
    step: 6,
    title: 'Masaüstü Dikey Oynatıcı & Otomatik Paywall',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/izle/bogazin-varisi/7',
    description:
      'Masaüstüne özel 2 kolonlu tiyatro modunda 9:16 dikey oynatıcı ve Space/M/F klavye kısayolları sunulur. Kilitli 7. bölümde Coin/VIP Paywall katmanı otomatik tetiklenir; tek tıkla bölüm açılabilir.',
  },
  {
    step: 7,
    title: 'Coin & VIP Mağazası',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/magaza',
    description:
      'Cüzdan özetinde Ücretli (Paid) ve promosyon kaynaklı Bonus Coin bakiyesi şeffafça ayrılır. Bonus yüzdeli Coin paketleri ile Aylık/Yıllık VIP abonelik planları karşılaştırmalı olarak sunulur.',
  },
  {
    step: 8,
    title: 'Web Ödeme & Fatura Akışı',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/odeme?type=coin&id=pkg-popular',
    description:
      'Seçili paketin ara toplam + %20 KDV kırılımı, "Demo / Test Ödeme Modu" rozetli güvenli kart önizleme formu ve zorunlu KVKK / Mesafeli Satış Sözleşmesi onayı tek akışta tamamlanır.',
  },
  {
    step: 9,
    title: 'Profil, Coin Ledger & KVKK Yönetimi',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/profil?tab=ledger',
    description:
      'Kullanıcılar izleme geçmişini, tüm Paid/Bonus hareketlerini gösteren şeffaf Coin Ledger tablosunu, geçmiş faturalarını, aktif cihaz oturumlarını ve KVKK uyumlu hesap silme sürecini buradan yönetir.',
  },
  {
    step: 10,
    title: 'Yetkisiz Erişim Koruması (403)',
    role: 'member',
    roleLabel: 'Rol: Standart Üye',
    route: '/403',
    description:
      'Standart Üye rolüyle /admin paneline veya bölge/lisans kısıtlı bir içeriğe erişilmeye çalışıldığında sistem katı rol korumasıyla 403 Yetkisiz Erişim sayfasına yönlendirir.',
  },
  {
    step: 11,
    title: 'Admin & İzlenme Analitiği Paneli',
    role: 'admin',
    roleLabel: 'Rol: Admin',
    route: '/admin',
    description:
      'Rol otomatik olarak Admin yapıldı. Toplam izlenme KPI’ları, 1.–10. bölüm terk (drop-off) hunisi, en çok Coin kazandıran diziler, içerik yayın durumu ve Audit Log destekli satış/iade yönetimi buradan izlenir.',
  },
  {
    step: 12,
    title: 'Destek, Hata & Sistem Ekranları',
    role: 'admin',
    roleLabel: 'Rol: Admin',
    route: '/destek',
    description:
      'Arama destekli SSS ve destek talebi formu (/destek), Navbar bildirim zili, KVKK çerez barı, 404/500/Bakım sayfaları ve logolu açılış animasyonuyla eksiksiz bir üretim platformu sunulur.',
  },
]

export const GuidedTour: React.FC = () => {
  const { setRole, setSearchModalOpen } = useApp()
  const { tourActive, tourStep, setTourStep, stopTour } = useTour()
  const navigate = useNavigate()
  const [autoPlay, setAutoPlay] = useState(false)

  const current = TOUR_STEPS[tourStep] || TOUR_STEPS[0]
  const totalSteps = TOUR_STEPS.length
  const progressPct = ((tourStep + 1) / totalSteps) * 100

  // Sync route & role whenever tour is active or step changes
  useEffect(() => {
    if (!tourActive) {
      setAutoPlay(false)
      return
    }
    const cfg = TOUR_STEPS[tourStep]
    if (!cfg) return
    setSearchModalOpen(false)
    setRole(cfg.role, { silent: true })
    navigate(cfg.route)
  }, [tourActive, tourStep, navigate, setRole, setSearchModalOpen])

  // Auto-advance every 6 seconds when enabled
  useEffect(() => {
    if (!tourActive || !autoPlay) return
    if (tourStep >= totalSteps - 1) {
      setAutoPlay(false)
      return
    }
    const timer = window.setInterval(() => {
      setTourStep(Math.min(totalSteps - 1, tourStep + 1))
    }, 6000)
    return () => window.clearInterval(timer)
  }, [tourActive, autoPlay, tourStep, totalSteps, setTourStep])

  // Keyboard shortcuts: Esc to exit, Left/Right arrows to step
  useEffect(() => {
    if (!tourActive) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        stopTour()
        return
      }
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight' && tourStep < totalSteps - 1) {
        setTourStep(tourStep + 1)
      } else if (e.key === 'ArrowLeft' && tourStep > 0) {
        setTourStep(tourStep - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [tourActive, tourStep, totalSteps, setTourStep, stopTour])

  if (!tourActive) return null

  const roleBadgeClass =
    current.role === 'admin'
      ? 'bg-[#8B5CF6]/20 text-[#C4B5FD] border-[#8B5CF6]/40'
      : current.role === 'member'
      ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35'
      : 'bg-[#F59E0B]/15 text-[#FCD34D] border-[#F59E0B]/35'

  const handleFinishAndExplore = () => {
    setAutoPlay(false)
    stopTour()
    navigate('/')
  }

  return (
    <div
      className="fixed top-[70px] inset-x-3 md:top-auto md:bottom-5 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 z-[95] md:w-[620px]"
      role="dialog"
      aria-label="DiziReels Sistem Turu"
    >
      <div className="rounded-2xl bg-[#14141B]/95 backdrop-blur-md border border-[rgba(255,255,255,0.14)] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Top thin Crimson progress bar */}
        <div className="h-[3px] w-full bg-[rgba(255,255,255,0.08)]">
          <div
            className="h-full bg-[#FF2E54] transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Top Row: Step Counter + Simulated Role Badge + Close */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF2E54] tabular-nums">
                <Compass className="w-3.5 h-3.5" />
                Adım {current.step} / {totalSteps}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${roleBadgeClass}`}
              >
                {current.roleLabel}
              </span>
              {autoPlay && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#FF2E54]/15 text-[#FF2E54]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E54] animate-pulse" />
                  Otomatik (6 sn)
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={stopTour}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
              title="Turu Bitir (Esc)"
            >
              <span>Bitir (Esc)</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Middle: Title & Product Explanation */}
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#F8FAFC] leading-snug">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Bottom Controls */}
          <div className="pt-2 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={tourStep === 0}
                onClick={() => setTourStep(Math.max(0, tourStep - 1))}
                className="h-9 px-3 rounded-xl bg-[#1B1B26] hover:bg-[#232333] disabled:opacity-35 text-xs font-semibold text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] inline-flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Önceki
              </button>

              <button
                type="button"
                onClick={() => setAutoPlay((a) => !a)}
                className={`h-9 px-3 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors ${
                  autoPlay
                    ? 'bg-[#FF2E54]/15 text-[#FF2E54] border-[#FF2E54]/40'
                    : 'bg-[#1B1B26] hover:bg-[#232333] text-[#94A3B8] hover:text-[#F8FAFC] border-[rgba(255,255,255,0.1)]'
                }`}
              >
                {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Otomatik Gez (6 sn)</span>
                <span className="sm:hidden">Oto (6sn)</span>
              </button>
            </div>

            {tourStep < totalSteps - 1 ? (
              <button
                type="button"
                onClick={() => setTourStep(tourStep + 1)}
                className="h-9 px-4 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors shadow-lg shadow-[#FF2E54]/20"
              >
                Sonraki
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishAndExplore}
                className="h-9 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#08080C] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Turu Bitir &amp; Serbest Gez
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
