import React from 'react'
import { NavLink } from 'react-router-dom'
import { Compass, Grid2X2, Crown, User, ShieldCheck } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export const MobileBottomNav: React.FC = () => {
  const { role } = useApp()

  const items = [
    { to: '/', label: 'Keşfet', icon: Compass, end: true },
    { to: '/kesfet', label: 'Kategoriler', icon: Grid2X2, end: false },
    { to: '/magaza', label: 'Mağaza', icon: Crown, end: false },
    { to: '/profil', label: 'Profil', icon: User, end: false },
    ...(role === 'admin'
      ? [{ to: '/admin', label: 'Admin', icon: ShieldCheck, end: false }]
      : []),
  ]

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#08080C]/92 backdrop-blur-md border-t border-[rgba(255,255,255,0.08)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Mobil Alt Menü"
    >
      <div
        className={`grid h-16 max-w-lg mx-auto px-1 ${
          items.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-xl transition-colors ${
                  isActive
                    ? 'text-[#FF2E54]'
                    : 'text-[#64748B] hover:text-[#F8FAFC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 ${
                      item.to === '/magaza' && !isActive ? 'text-[#F5B841]/80' : ''
                    }`}
                  />
                  <span className="text-[10px] font-semibold tracking-tight leading-none">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
