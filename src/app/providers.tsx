import React from 'react'
import { ToastProvider } from '../shared/context/ToastContext'
import { AppProvider } from '../shared/context/AppContext'

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ToastProvider>
      <AppProvider>{children}</AppProvider>
    </ToastProvider>
  )
}
