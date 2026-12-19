import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Cookie, SlidersHorizontal, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useTour } from '../../context/TourContext'

const COOKIE_KEY = 'dizireels_cookie_consent'

export const CookieBanner: React.FC = () => {
  const { showToast } = useApp()
  const { tourActive } = useTour()
  const [visible, setVisible] = useState(false)
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)
  const [personalizationEnabled, setPersonalizationEnabled] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY)
      if (!saved) {
        const t = window.setTimeout(() => setVisible(true), 1600)
        return () => window.clearTimeout(t)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const saveConsent = (mode: 'all' | 'essential' | 'custom') => {
    const payload =
      mode === 'all'
        ? { essential: true, analytics: true, personalization: true }
        : mode === 'essential'
        ? { essential: true, analytics: false, personalization: false }
        : {
            essential: true,
            analytics: analyticsEnabled,
            personalization: personalizationEnabled,
          }
    try {
      localStorage.setItem(COOKIE_KEY, JSON.stringify(payload))
    } catch {
      // ignore
    }
    setVisible(false)
    setPrefsOpen(false)
    showToast('Çerez tercihleriniz kaydedildi.', 'info')
  }

  if (tourActive || (!visible && !prefsOpen)) return null

  return (
    <>
      {/* Minimal Bottom-Left Bar (never collides with MobileBottomNav or DemoBar) */}
      {visible && !prefsOpen && (
        <div className="fixed bottom-20 left-3 right-16 md:bottom-4 md:left-4 md:right-auto md:max-w-lg z-40">
          <div className="p-4 rounded-2xl bg-[#111118]/95 backdrop-blur-xl border border-[rgba(255,255,255,0.14)] shadow-2xl space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#171721] border border-[rgba(255,255,255,0.08)] flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4 text-[#F5B841]" />
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                DiziReels’te izleme deneyiminizi iyileştirmek için 6698 sayılı{' '}
                <Link to="/yasal/kvkk" className="text-[#F8FAFC] underline hover:text-[#FF2E54]">
                  KVKK
                </Link>{' '}
                kapsamında çerezler kullanıyoruz.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveConsent('all')}
                className="h-8 px-3.5 rounded-lg bg-[#FF2E54] hover:bg-[#E11D48] text-white text-xs font-semibold transition-colors"
              >
                Tümünü Kabul Et
              </button>
              <button
                type="button"
                onClick={() => saveConsent('essential')}
                className="h-8 px-3 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border border-[rgba(255,255,255,0.1)] text-xs font-medium transition-colors"
              >
                Sadece Zorunlu
              </button>
              <button
                type="button"
                onClick={() => setPrefsOpen(true)}
                className="h-8 px-2.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-medium inline-flex items-center gap-1 transition-colors"
              >
                <SlidersHorizontal className="w-3 h-3" />
                Tercihleri Yönet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Preferences Modal */}
      {prefsOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.14)] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.08)]">
              <h3 className="font-display font-bold text-base text-[#F8FAFC]">
                KVKK Çerez Tercihleri
              </h3>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-[#F8FAFC] text-xs">Zorunlu Çerezler</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Oturum güvenliği ve oynatıcı çalışması için gereklidir.
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#10B981] shrink-0">
                  Her Zaman Aktif
                </span>
              </div>

              <label className="p-3.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <div className="font-semibold text-[#F8FAFC] text-xs">
                    Performans &amp; Analitik
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    Video akış kalitesi ve hata teşhisi için anonim ölçümler.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="accent-[#FF2E54] w-4 h-4"
                />
              </label>

              <label className="p-3.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)] flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <div className="font-semibold text-[#F8FAFC] text-xs">
                    İçerik Kişiselleştirme
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    İlgi alanınıza göre kısa dizi önerileri sunmamızı sağlar.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={personalizationEnabled}
                  onChange={(e) => setPersonalizationEnabled(e.target.checked)}
                  className="accent-[#FF2E54] w-4 h-4"
                />
              </label>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => saveConsent('essential')}
                  className="flex-1 h-10 rounded-xl bg-[#171721] text-xs font-semibold text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  Sadece Zorunlu
                </button>
                <button
                  type="button"
                  onClick={() => saveConsent('custom')}
                  className="flex-1 h-10 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-xs font-semibold transition-colors"
                >
                  Tercihleri Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
