import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { DemoBar } from './DemoBar'
import { CookieBanner } from './CookieBanner'
import { ScrollToTopButton } from './ScrollToTopButton'

interface LayoutProps {
  children: React.ReactNode
  hideFooter?: boolean
  hideNavbar?: boolean
}

export const Layout: React.FC<LayoutProps> = ({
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
