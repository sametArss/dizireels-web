import React, { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useApp } from '../shared/context/AppContext'
import { MainLayout } from '../shared/components/layout/MainLayout'
import { AdminLayout } from '../shared/components/layout/AdminLayout'
import { HomePage } from '../features/catalog/pages/HomePage'
import { CatalogPage } from '../features/catalog/pages/CatalogPage'
import { DramaDetailPage } from '../features/catalog/pages/DramaDetailPage'
import { WatchPage } from '../features/player/pages/WatchPage'
import { ShopPage } from '../features/billing/pages/ShopPage'
import { CheckoutPage } from '../features/billing/pages/CheckoutPage'
import {
  CheckoutFailedPage,
  CheckoutSuccessPage,
} from '../features/billing/pages/CheckoutResultPage'
import { ProfilePage } from '../features/profile/pages/ProfilePage'
import {
  LoginPage,
  RegisterPage,
  ResetPasswordPage,
} from '../features/auth/pages/AuthPages'
import { LegalPage } from '../features/support/pages/LegalPage'
import { SupportPage } from '../features/support/pages/SupportPage'
import { AdminOverviewPage } from '../features/admin/pages/AdminOverviewPage'
import { AdminContentPage } from '../features/admin/pages/AdminContentPage'
import { AdminSalesPage } from '../features/admin/pages/AdminSalesPage'
import { MaintenancePage } from '../shared/pages/errors/MaintenancePage'
import {
  ForbiddenPage,
  NotFoundPage,
  ServerErrorPage,
  UnauthorizedPage,
} from '../shared/pages/errors/ErrorPages'

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/** Route Guard: redirects non-admin users to /403 */
const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role } = useApp()
  if (role !== 'admin') {
    return <Navigate to="/403" replace />
  }
  return <AdminLayout>{children}</AdminLayout>
}

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Auth Feature */}
      <Route
        path="/giris"
        element={
          <MainLayout hideNavbar hideFooter>
            <LoginPage />
          </MainLayout>
        }
      />
      <Route
        path="/kayit"
        element={
          <MainLayout hideNavbar hideFooter>
            <RegisterPage />
          </MainLayout>
        }
      />
      <Route
        path="/sifre-sifirla"
        element={
          <MainLayout hideNavbar hideFooter>
            <ResetPasswordPage />
          </MainLayout>
        }
      />

      {/* Planned Maintenance */}
      <Route
        path="/bakim"
        element={
          <MainLayout hideNavbar hideFooter>
            <MaintenancePage />
          </MainLayout>
        }
      />

      {/* Player Feature (Web Theater Mode / Mobile 100dvh Reels) */}
      <Route
        path="/izle/:slug/:episode"
        element={
          <MainLayout hideFooter hideBottomNav>
            <WatchPage />
          </MainLayout>
        }
      />

      {/* Admin Feature (Guarded) */}
      <Route
        path="/admin"
        element={
          <AdminGuard>
            <AdminOverviewPage />
          </AdminGuard>
        }
      />
      <Route
        path="/admin/icerikler"
        element={
          <AdminGuard>
            <AdminContentPage />
          </AdminGuard>
        }
      />
      <Route
        path="/admin/satislar"
        element={
          <AdminGuard>
            <AdminSalesPage />
          </AdminGuard>
        }
      />

      {/* Catalog Feature */}
      <Route
        path="/"
        element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        }
      />
      <Route
        path="/kesfet"
        element={
          <MainLayout>
            <CatalogPage />
          </MainLayout>
        }
      />
      <Route
        path="/dizi/:slug"
        element={
          <MainLayout>
            <DramaDetailPage />
          </MainLayout>
        }
      />

      {/* Billing Feature */}
      <Route
        path="/magaza"
        element={
          <MainLayout>
            <ShopPage />
          </MainLayout>
        }
      />
      <Route
        path="/odeme"
        element={
          <MainLayout>
            <CheckoutPage />
          </MainLayout>
        }
      />
      <Route
        path="/odeme/basarili"
        element={
          <MainLayout>
            <CheckoutSuccessPage />
          </MainLayout>
        }
      />
      <Route
        path="/odeme/basarisiz"
        element={
          <MainLayout>
            <CheckoutFailedPage />
          </MainLayout>
        }
      />

      {/* Profile Feature */}
      <Route
        path="/profil"
        element={
          <MainLayout>
            <ProfilePage />
          </MainLayout>
        }
      />

      {/* Support & Legal Feature */}
      <Route
        path="/destek"
        element={
          <MainLayout>
            <SupportPage />
          </MainLayout>
        }
      />
      <Route
        path="/yasal/kvkk"
        element={
          <MainLayout>
            <LegalPage doc="kvkk" />
          </MainLayout>
        }
      />
      <Route
        path="/yasal/kosullar"
        element={
          <MainLayout>
            <LegalPage doc="kosullar" />
          </MainLayout>
        }
      />

      {/* System & Error Pages */}
      <Route
        path="/401"
        element={
          <MainLayout>
            <UnauthorizedPage />
          </MainLayout>
        }
      />
      <Route
        path="/403"
        element={
          <MainLayout>
            <ForbiddenPage />
          </MainLayout>
        }
      />
      <Route
        path="/404"
        element={
          <MainLayout>
            <NotFoundPage />
          </MainLayout>
        }
      />
      <Route
        path="/500"
        element={
          <MainLayout>
            <ServerErrorPage />
          </MainLayout>
        }
      />
      <Route
        path="*"
        element={
          <MainLayout>
            <NotFoundPage />
          </MainLayout>
        }
      />
    </Routes>
  )
}
