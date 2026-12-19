import React from 'react'
import { Link } from 'react-router-dom'
import { Globe, Smartphone } from 'lucide-react'
import { BrandLogo } from '../ui/BrandLogo'
import { useApp } from '../../context/AppContext'

export const Footer: React.FC = () => {
  const { language, setLanguage, showToast } = useApp()

  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#08080C] mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Col 1: Brand & Description */}
          <div className="space-y-3.5">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Türkiye’nin yeni nesil sinematik kısa dizi platformu. 1-2 dakikalık yüksek tempolu
              dikey bölümlerle her an, her ekranda kesintisiz hikâye deneyimi.
            </p>
          </div>

          {/* Col 2: Hızlı Linkler */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3.5">
              Hızlı Linkler
            </h4>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/" className="hover:text-[#F8FAFC] transition-colors">
                  Keşfet
                </Link>
              </li>
              <li>
                <Link to="/kesfet" className="hover:text-[#F8FAFC] transition-colors">
                  Tüm Kategoriler
                </Link>
              </li>
              <li>
                <Link to="/magaza" className="hover:text-[#F8FAFC] transition-colors">
                  VIP &amp; Coin Mağazası
                </Link>
              </li>
              <li>
                <Link to="/profil" className="hover:text-[#F8FAFC] transition-colors">
                  Hesabım &amp; Faturalar
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Yasal & Destek */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3.5">
              Yasal &amp; Destek
            </h4>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/yasal/kvkk" className="hover:text-[#F8FAFC] transition-colors">
                  KVKK Aydınlatma Metni
                </Link>
              </li>
              <li>
                <Link to="/yasal/kosullar" className="hover:text-[#F8FAFC] transition-colors">
                  Kullanım Koşulları &amp; Gizlilik
                </Link>
              </li>
              <li>
                <Link to="/destek" className="hover:text-[#F8FAFC] transition-colors">
                  Yardım Merkezi &amp; SSS
                </Link>
              </li>
              <li>
                <Link to="/bakim" className="hover:text-[#F8FAFC] transition-colors">
                  Sistem Durumu &amp; Bakım
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Mobil Uygulamalar (App Store & Google Play) */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                Mobil Uygulama
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                Yakında
              </span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              DiziReels iOS ve Android uygulamaları çok yakında mağazalarda.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  showToast('DiziReels iOS uygulaması yakında App Store’da!', 'info')
                }
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111118] hover:bg-[#171721] border border-[rgba(255,255,255,0.1)] transition-colors text-left"
              >
                <svg className="w-5 h-5 fill-[#F8FAFC] shrink-0" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div>
                  <div className="text-[10px] text-[#94A3B8] leading-none">Çok yakında</div>
                  <div className="text-xs font-bold text-[#F8FAFC] mt-0.5">App Store</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  showToast('DiziReels Android uygulaması yakında Google Play’de!', 'info')
                }
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#111118] hover:bg-[#171721] border border-[rgba(255,255,255,0.1)] transition-colors text-left"
              >
                <Smartphone className="w-5 h-5 text-[#F8FAFC] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#94A3B8] leading-none">Çok yakında</div>
                  <div className="text-xs font-bold text-[#F8FAFC] mt-0.5">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Language Switcher + Copyright */}
        <div className="mt-10 pt-6 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#64748B]">
            © 2026 DiziReels Medya A.Ş. Tüm hakları saklıdır. İstanbul, Türkiye.
          </p>

          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#64748B]" />
            <div className="inline-flex items-center bg-[#111118] p-0.5 rounded-lg border border-[rgba(255,255,255,0.08)]">
              {(['TR', 'EN'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    language === lang
                      ? 'bg-[#1F1F2E] text-[#F8FAFC]'
                      : 'text-[#64748B] hover:text-[#94A3B8]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
