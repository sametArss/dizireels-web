import React, { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react'

export type ToastVariant = 'success' | 'info' | 'warning' | 'error'

export interface ToastItem {
  id: number
  text: string
  variant: ToastVariant
}

interface ToastContextValue {
  showToast: (text: string, variant?: ToastVariant) => void
  dismissToast: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (text: string, variant: ToastVariant = 'info') => {
      const id = Date.now() + Math.floor(Math.random() * 1000)
      setToasts((prev) => [...prev.slice(-3), { id, text, variant }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3800)
    },
    []
  )

  const iconMap: Record<ToastVariant, React.ReactNode> = {
    success: <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />,
    info: <Info className="w-4 h-4 text-[#94A3B8] shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />,
    error: <XCircle className="w-4 h-4 text-[#EF4444] shrink-0" />,
  }

  const barColorMap: Record<ToastVariant, string> = {
    success: 'bg-[#10B981]',
    info: 'bg-[#FF2E54]',
    warning: 'bg-[#F59E0B]',
    error: 'bg-[#EF4444]',
  }

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}

      {/* Global Toast Container — Top Right, above navbar & modals */}
      <div
        className="fixed top-20 right-4 sm:right-6 z-[70] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto relative overflow-hidden rounded-xl bg-[#111118]/95 backdrop-blur-md border border-[rgba(255,255,255,0.14)] shadow-2xl"
          >
            <div className="flex items-start gap-2.5 px-4 py-3 pr-9 text-sm text-[#F8FAFC]">
              <span className="mt-0.5">{iconMap[t.variant]}</span>
              <span className="leading-snug flex-1">{t.text}</span>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="absolute top-2.5 right-2.5 p-1 rounded-md text-[#64748B] hover:text-[#F8FAFC] hover:bg-[#1F1F2E] transition-colors"
                aria-label="Bildirimi kapat"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {/* Slim animated countdown bar */}
            <div className="h-[2px] w-full bg-[rgba(255,255,255,0.06)]">
              <div
                className={`h-full w-full ${barColorMap[t.variant]} animate-toast-progress`}
              />
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
