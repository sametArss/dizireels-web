import React, { createContext, useCallback, useContext, useState } from 'react'

interface TourContextValue {
  tourActive: boolean
  tourStep: number
  startTour: () => void
  stopTour: () => void
  setTourStep: (step: number) => void
}

const TourContext = createContext<TourContextValue | undefined>(undefined)

export const TourProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tourActive, setTourActive] = useState<boolean>(false)
  const [tourStep, setTourStep] = useState<number>(0)

  const startTour = useCallback(() => {
    setTourStep(0)
    setTourActive(true)
  }, [])

  const stopTour = useCallback(() => {
    setTourActive(false)
  }, [])

  return (
    <TourContext.Provider
      value={{
        tourActive,
        tourStep,
        startTour,
        stopTour,
        setTourStep,
      }}
    >
      {children}
    </TourContext.Provider>
  )
}

export function useTour() {
  const ctx = useContext(TourContext)
  if (!ctx) throw new Error('useTour must be used within TourProvider')
  return ctx
}
