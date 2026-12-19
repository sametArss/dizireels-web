import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { MobileBottomNav } from './MobileBottomNav'
import { CookieBanner } from '../ui/CookieBanner'
import { ScrollToTopButton } from '../ui/ScrollToTopButton'
import { DemoBar } from '../../../features/tour/components/DemoBar'

interface MainLayoutProps {
  children: React.ReactNode
  hideFooter?: boolean
  hideNavbar?: boolean
  hideBottomNav?: boolean
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  hideFooter = false,
  hideNavbar = false,
  hideBottomNav = false,
}) => {
  const showBottomNav = !hideBottomNav && !hideNavbar

  return (
    <div className="min-h-screen flex flex-col bg-[#08080C] text-[#F8FAFC] overflow-x-hidden">
      {!hideNavbar && <Navbar />}
      <main
        className={`flex-1 ${!hideNavbar ? 'pt-16' : ''} ${
          showBottomNav ? 'pb-20 md:pb-0' : ''
        }`}
      >
        {children}
      </main>
      {!hideFooter && <Footer />}
      {showBottomNav && <MobileBottomNav />}
      <ScrollToTopButton />
      <CookieBanner />
      <DemoBar />
    </div>
  )
}
