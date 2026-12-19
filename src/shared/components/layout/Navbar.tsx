import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Search,
  Coins,
  Crown,
  User,
  LogOut,
  Bookmark,
  History,
  Menu,
  X,
  ShieldCheck,
  Receipt,
  Bell,
  CheckCheck,
  HelpCircle,
  Compass,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useTour } from '../../context/TourContext'
import { BrandLogo } from '../ui/BrandLogo'

export const Navbar: React.FC = () => {
  const {
    role,
    setRole,
    user,
    totalCoins,
    setSearchModalOpen,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp()
  const { tourActive, startTour } = useTour()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
    }`

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#08080C]/80 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center shrink-0">
            <BrandLogo size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Keşfet
            </NavLink>
            <NavLink to="/kesfet" className={navLinkClass}>
              Kategoriler
            </NavLink>
            <NavLink to="/profil?tab=favorites" className={navLinkClass}>
              Listem
            </NavLink>
            <NavLink to="/magaza" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-[#F5B841]" />
                VIP &amp; Coin
              </span>
            </NavLink>
            <NavLink to="/destek" className={navLinkClass}>
              Destek
            </NavLink>
          </nav>
        </div>

        {/* Center: Command Palette Search Trigger */}
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="hidden md:flex items-center justify-between flex-1 max-w-md h-10 px-3.5 rounded-lg bg-[#111118] hover:bg-[#171721] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] text-sm text-[#64748B] transition-colors"
        >
          <span className="inline-flex items-center gap-2.5 truncate">
            <Search className="w-4 h-4 text-[#64748B]" />
            <span>Dizi, tür veya oyuncu ara...</span>
          </span>
          <kbd className="px-1.5 py-0.5 text-[11px] font-medium text-[#64748B] bg-[#171721] border border-[rgba(255,255,255,0.08)] rounded shrink-0">
            Ctrl+K
          </kbd>
        </button>

        {/* Right: Turu Başlat, Search Icon (mobile), Notifications, Coin Wallet, User */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={startTour}
            className={`relative h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
              tourActive
                ? 'bg-[#FF2E54]/20 text-[#FF2E54] border-[#FF2E54]/50'
                : 'bg-[#171721] hover:bg-[#1F1F2E] text-[#F8FAFC] border-[#FF2E54]/40 hover:border-[#FF2E54]/70'
            }`}
            title="12 Adımlık İnteraktif Sistem Turunu Başlat"
          >
            {!tourActive && (
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF2E54] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF2E54]" />
              </span>
            )}
            <Compass className="w-3.5 h-3.5 text-[#FF2E54] shrink-0" />
            <span className="hidden sm:inline">Turu Başlat</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171721]"
            aria-label="Hızlı Arama"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Notification Bell Dropdown */}
          {role !== 'guest' && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o)
                  setMenuOpen(false)
                }}
                className="relative w-9 h-9 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                aria-label="Bildirimler"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF2E54] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotifOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#111118] border border-[rgba(255,255,255,0.12)] rounded-2xl shadow-2xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F8FAFC]">
                        Bildirimler
                      </span>
                      {unreadNotificationCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF2E54] hover:underline"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Tümünü Okundu İşaretle
                        </button>
                      )}
                    </div>

                    <div className="divide-y divide-[rgba(255,255,255,0.06)] max-h-80 overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id)
                            setNotifOpen(false)
                            if (n.link) navigate(n.link)
                          }}
                          className={`w-full text-left p-4 hover:bg-[#1F1F2E]/70 transition-colors flex items-start gap-3 ${
                            !n.read ? 'bg-[#171721]/60' : ''
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                              n.read
                                ? 'bg-transparent'
                                : n.accent === 'vip'
                                ? 'bg-[#F5B841]'
                                : n.accent === 'ai'
                                ? 'bg-[#8B5CF6]'
                                : 'bg-[#FF2E54]'
                            }`}
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#F8FAFC] truncate">
                                {n.title}
                              </span>
                              <span className="text-[10px] text-[#64748B] shrink-0">
                                {n.time}
                              </span>
                            </div>
                            <p className="text-xs text-[#94A3B8] leading-relaxed">{n.body}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Coin Wallet */}
          {role !== 'guest' && (
            <Link
              to="/magaza"
              className="flex items-center gap-2 h-9 px-3 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(245,184,65,0.35)] transition-colors"
              title="Coin Cüzdanı"
            >
              <Coins className="w-4 h-4 text-[#F5B841]" />
              <span className="text-sm font-semibold text-[#F8FAFC] tabular-nums">
                {totalCoins}{' '}
                <span className="text-[#94A3B8] font-normal hidden sm:inline">Coin</span>
              </span>
            </Link>
          )}

          {/* User Menu or Login */}
          {role === 'guest' ? (
            <Link
              to="/giris"
              className="h-9 px-4 rounded-lg bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center transition-colors"
            >
              Giriş Yap
            </Link>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((o) => !o)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2.5 h-9 pl-1.5 pr-3 rounded-lg bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] transition-colors"
              >
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                    role === 'vip'
                      ? 'bg-[#F5B841] text-[#08080C]'
                      : 'bg-[#FF2E54]/20 text-[#FF2E54]'
                  }`}
                >
                  {user?.avatarInitials}
                </div>
                <span className="text-sm font-medium text-[#F8FAFC] hidden sm:inline max-w-[110px] truncate">
                  {role === 'vip'
                    ? 'VIP Üye'
                    : role === 'admin'
                    ? 'Admin'
                    : user?.name.split(' ')[0]}
                </span>
              </button>

              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-60 bg-[#111118] border border-[rgba(255,255,255,0.12)] rounded-xl shadow-2xl py-2 z-50">
                    <div className="px-3.5 py-2.5 border-b border-[rgba(255,255,255,0.08)]">
                      <div className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-1.5">
                        {user?.name}
                        {role === 'vip' && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-[#F5B841]/15 text-[#F5B841] border border-[#F5B841]/30">
                            VIP
                          </span>
                        )}
                        {role === 'admin' && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-[#FF2E54]/15 text-[#FF2E54] border border-[#FF2E54]/30">
                            ADMIN
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#64748B] truncate">{user?.email}</div>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profil"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <User className="w-4 h-4" /> Hesabım &amp; Ayarlar
                      </Link>
                      <Link
                        to="/profil?tab=history"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <History className="w-4 h-4" /> İzleme Geçmişi
                      </Link>
                      <Link
                        to="/profil?tab=favorites"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <Bookmark className="w-4 h-4" /> Listem
                      </Link>
                      <Link
                        to="/profil?tab=billing"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <Receipt className="w-4 h-4" /> Faturalar &amp; Abonelik
                      </Link>
                      <Link
                        to="/destek"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <HelpCircle className="w-4 h-4" /> Yardım &amp; SSS
                      </Link>
                      {role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#FF2E54] font-semibold hover:bg-[#1F1F2E] transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4" /> Yönetim Paneli
                        </Link>
                      )}
                      <Link
                        to="/magaza"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#F5B841] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <Crown className="w-4 h-4" /> VIP &amp; Coin Mağazası
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-[rgba(255,255,255,0.08)]">
                      <button
                        type="button"
                        onClick={() => {
                          setRole('guest')
                          setMenuOpen(false)
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#EF4444] hover:bg-[#1F1F2E] transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Çıkış Yap
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171721]"
            aria-label="Menüyü aç"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden bg-[#111118] border-b border-[rgba(255,255,255,0.08)] px-4 py-4 space-y-2">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileNavOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#F8FAFC] hover:bg-[#1F1F2E]"
            >
              Keşfet
            </Link>
            <Link
              to="/kesfet"
              onClick={() => setMobileNavOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:bg-[#1F1F2E]"
            >
              Kategoriler
            </Link>
            <Link
              to="/profil?tab=favorites"
              onClick={() => setMobileNavOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:bg-[#1F1F2E]"
            >
              Listem
            </Link>
            <Link
              to="/magaza"
              onClick={() => setMobileNavOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#F5B841] hover:bg-[#1F1F2E]"
            >
              VIP &amp; Coin Mağazası
            </Link>
            <Link
              to="/destek"
              onClick={() => setMobileNavOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[#94A3B8] hover:bg-[#1F1F2E]"
            >
              Yardım &amp; SSS
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
