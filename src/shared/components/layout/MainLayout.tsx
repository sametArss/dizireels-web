import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CookieBanner } from '../ui/CookieBanner'
import { ScrollToTopButton } from '../ui/ScrollToTopButton'
import { DemoBar } from '../../../features/tour/components/DemoBar'

interface MainLayoutProps {
  children: React.ReactNode
  hideFooter?: boolean
  hideNavbar?: boolean
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  hideFooter = false,
  hideNavbar = false,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#08080C] text-[#F8FAFC]">
      {!hideNavbar && <Navbar />}
      <main className={`flex-1 ${!hideNavbar ? 'pt-16' : ''}`}>{children}</main>
      {!hideFooter && <Footer />}
      <ScrollToTopButton />
      <CookieBanner />
      <DemoBar />
    </div>
  )
}
