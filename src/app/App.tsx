import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AppProviders } from './providers'
import { AppRoutes, ScrollToTop } from './router'
import { useApp } from '../shared/context/AppContext'
import { Preloader, RouteProgressBar } from '../shared/components/ui/Preloader'
import { SearchModal } from '../features/catalog/components/SearchModal'
import { GuidedTour } from '../features/tour/components/GuidedTour'

const AppShell: React.FC = () => {
  const { preloaderVisible, closePreloader } = useApp()

  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteProgressBar />
      <Preloader visible={preloaderVisible} onFinish={closePreloader} />
      <SearchModal />
      <GuidedTour />
      <AppRoutes />
    </BrowserRouter>
  )
}

export const App: React.FC = () => {
  return (
    <AppProviders>
      <AppShell />
    </AppProviders>
  )
}

export default App
