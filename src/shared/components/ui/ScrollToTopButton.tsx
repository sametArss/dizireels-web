import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export const ScrollToTopButton: React.FC = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 320)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-20 right-3 md:bottom-6 md:right-6 z-40 w-11 h-11 md:w-10 md:h-10 rounded-xl bg-[#171721]/95 hover:bg-[#FF2E54] backdrop-blur-md border border-[rgba(255,255,255,0.14)] hover:border-[#FF2E54] text-[#F8FAFC] shadow-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
      aria-label="Yukarı çık"
      title="Yukarı Çık"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  )
}
