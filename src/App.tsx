import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { AppProvider, useApp } from './context/AppContext'
import { Layout } from './components/Layout'
import { Preloader, RouteProgressBar } from './components/Preloader'
import { SearchModal } from './components/SearchModal'
import { GuidedTour } from './components/GuidedTour'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'
import { DramaDetailPage } from './pages/DramaDetailPage'
import { WatchPage } from './pages/WatchPage'
import { ShopPage } from './pages/ShopPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { CheckoutFailedPage, CheckoutSuccessPage } from './pages/CheckoutResultPage'
import { ProfilePage } from './pages/ProfilePage'
import { LoginPage, RegisterPage, ResetPasswordPage } from './pages/AuthPages'
import { LegalPage } from './pages/LegalPage'
import { SupportPage } from './pages/SupportPage'
import { MaintenancePage } from './pages/MaintenancePage'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage'
import { AdminContentPage } from './pages/admin/AdminContentPage'
import { AdminSalesPage } from './pages/admin/AdminSalesPage'
import {
  ForbiddenPage,
  NotFoundPage,
  ServerErrorPage,
  UnauthorizedPage,
} from './pages/errors/ErrorPages'

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const AppShell: React.FC = () => {
  const { preloaderVisible, closePreloader } = useApp()

  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteProgressBar />
      <Preloader visible={preloaderVisible} onFinish={closePreloader} />
      <SearchModal />
      <GuidedTour />

      <Routes>
        {/* Auth Pages */}
        <Route
          path="/giris"
          element={
            <Layout hideNavbar hideFooter>
              <LoginPage />
            </Layout>
          }
        />
        <Route
          path="/kayit"
          element={
            <Layout hideNavbar hideFooter>
              <RegisterPage />
            </Layout>
          }
        />
        <Route
          path="/sifre-sifirla"
          element={
            <Layout hideNavbar hideFooter>
              <ResetPasswordPage />
            </Layout>
          }
        />

        {/* Planned Maintenance Page */}
        <Route
          path="/bakim"
          element={
            <Layout hideNavbar hideFooter>
              <MaintenancePage />
            </Layout>
          }
        />

        {/* Theater Watch Mode */}
        <Route
          path="/izle/:slug/:episode"
          element={
            <Layout hideFooter>
              <WatchPage />
            </Layout>
          }
        />

        {/* Admin Panel (Protected by AdminLayout -> redirects to /403 if role !== 'admin') */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <AdminOverviewPage />
            </AdminLayout>
          }
        />
        <Route
          path="/admin/icerikler"
          element={
            <AdminLayout>
              <AdminContentPage />
            </AdminLayout>
          }
        />
        <Route
          path="/admin/satislar"
          element={
            <AdminLayout>
              <AdminSalesPage />
            </AdminLayout>
          }
        />

        {/* Standard Pages */}
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/kesfet"
          element={
            <Layout>
              <CatalogPage />
            </Layout>
          }
        />
        <Route
          path="/dizi/:slug"
          element={
            <Layout>
              <DramaDetailPage />
            </Layout>
          }
        />
        <Route
          path="/magaza"
          element={
            <Layout>
              <ShopPage />
            </Layout>
          }
        />
        <Route
          path="/odeme"
          element={
            <Layout>
              <CheckoutPage />
            </Layout>
          }
        />
        <Route
          path="/odeme/basarili"
          element={
            <Layout>
              <CheckoutSuccessPage />
            </Layout>
          }
        />
        <Route
          path="/odeme/basarisiz"
          element={
            <Layout>
              <CheckoutFailedPage />
            </Layout>
          }
        />
        <Route
          path="/profil"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />
        <Route
          path="/destek"
          element={
            <Layout>
              <SupportPage />
            </Layout>
          }
        />

        {/* Legal Pages */}
        <Route
          path="/yasal/kvkk"
          element={
            <Layout>
              <LegalPage doc="kvkk" />
            </Layout>
          }
        />
        <Route
          path="/yasal/kosullar"
          element={
            <Layout>
              <LegalPage doc="kosullar" />
            </Layout>
          }
        />

        {/* System & Error Pages */}
        <Route
          path="/401"
          element={
            <Layout>
              <UnauthorizedPage />
            </Layout>
          }
        />
        <Route
          path="/403"
          element={
            <Layout>
              <ForbiddenPage />
            </Layout>
          }
        />
        <Route
          path="/404"
          element={
            <Layout>
              <NotFoundPage />
            </Layout>
          }
        />
        <Route
          path="/500"
          element={
            <Layout>
              <ServerErrorPage />
            </Layout>
          }
        />
        <Route
          path="*"
          element={
            <Layout>
              <NotFoundPage />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export const App: React.FC = () => {
  return (
    <ToastProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ToastProvider>
  )
}

export default App
