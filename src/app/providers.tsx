import React from 'react'
import { ToastProvider } from '../shared/context/ToastContext'
import { TourProvider } from '../shared/context/TourContext'
import { AppProvider } from '../shared/context/AppContext'

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ToastProvider>
      <TourProvider>
        <AppProvider>{children}</AppProvider>
      </TourProvider>
    </ToastProvider>
  )
}
