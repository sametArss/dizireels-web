import React from 'react'
import { Link, NavLink, Navigate } from 'react-router-dom'
import {
  BarChart3,
  Film,
  Receipt,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { BrandLogo } from '../ui/BrandLogo'
import { DemoBar } from '../../../features/tour/components/DemoBar'

interface AdminLayoutProps {
  children: React.ReactNode
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { role, user } = useApp()

  // Strict role guard: non-admin users are redirected to /403
  if (role !== 'admin') {
    return <Navigate to="/403" replace />
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#FF2E54]/14 text-[#F8FAFC] border border-[#FF2E54]/35'
        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171721] border border-transparent'
    }`

  return (
    <div className="min-h-screen bg-[#08080C] text-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Left Admin Sidebar */}
      <aside className="w-full lg:w-64 xl:w-72 bg-[#111118] border-b lg:border-b-0 lg:border-r border-[rgba(255,255,255,0.08)] flex flex-col justify-between shrink-0 lg:sticky lg:top-0 lg:h-screen">
        <div className="p-5 space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/admin">
              <BrandLogo size="md" badge="ADMIN" />
            </Link>
          </div>

          <nav className="space-y-1.5">
            <NavLink to="/admin" end className={navClass}>
              <BarChart3 className="w-4 h-4 text-[#FF2E54]" />
              Genel Bakış &amp; Analitik
            </NavLink>
            <NavLink to="/admin/icerikler" className={navClass}>
              <Film className="w-4 h-4 text-[#8B5CF6]" />
              İçerik &amp; Bölüm Yönetimi
            </NavLink>
            <NavLink to="/admin/satislar" className={navClass}>
              <Receipt className="w-4 h-4 text-[#F5B841]" />
              Satışlar &amp; Coin Destek
            </NavLink>
          </nav>
        </div>

        <div className="p-5 border-t border-[rgba(255,255,255,0.08)] space-y-3">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#171721] border border-[rgba(255,255,255,0.06)]">
            <div className="w-8 h-8 rounded-lg bg-[#FF2E54]/20 text-[#FF2E54] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#F8FAFC] truncate">{user?.name}</div>
              <div className="text-[11px] text-[#64748B] truncate">{user?.email}</div>
            </div>
          </div>

          <Link
            to="/"
            className="w-full h-10 px-3.5 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.08)] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Platforma Dön (Kullanıcı Görünümü)
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 max-w-[1360px]">{children}</main>

      <DemoBar />
    </div>
  )
}
