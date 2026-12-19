import React, { createContext, useContext, useState, useMemo, useCallback } from 'react'
import {
  INITIAL_DEVICES,
  INITIAL_LEDGER,
  DeviceSession,
  LedgerEntry,
} from '../data/mockDramas'
import {
  AdminAuditRecord,
  INITIAL_ADMIN_AUDIT,
  INITIAL_INVOICES,
  InvoiceRecord,
} from '../data/mockAdminAndBilling'
import { ToastVariant, useToast } from './ToastContext'

export type UserRole = 'guest' | 'member' | 'vip' | 'admin'
export type PublishStatus = 'Yayında' | 'Taslak' | 'Arşiv'

export interface NotificationItem {
  id: string
  title: string
  body: string
  time: string
  read: boolean
  link?: string
  accent: 'brand' | 'vip' | 'ai'
}

export interface WatchProgressItem {
  slug: string
  episode: number
  progressPercent: number
  updatedAt: string
}

export interface CheckoutResultState {
  status: 'success' | 'failed'
  orderId: string
  itemName: string
  kind: 'coin' | 'vip'
  paidCoins?: number
  bonusCoins?: number
  amountTry: number
  date: string
  errorReason?: string
}

export interface VipSubscriptionState {
  active: boolean
  planName: string
  renewalDate: string
  priceTry: number
  canceledAt?: string
}

interface ToastMessage {
  id: number
  text: string
  variant: 'success' | 'info' | 'warning' | 'error'
}

interface AppContextValue {
  role: UserRole
  setRole: (role: UserRole, options?: { silent?: boolean }) => void
  user: {
    name: string
    email: string
    avatarInitials: string
  } | null
  paidCoins: number
  bonusCoins: number
  totalCoins: number
  favorites: string[]
  toggleFavorite: (slug: string) => void
  unlockedEpisodes: Record<string, number[]>
  isEpisodeUnlocked: (slug: string, episodeNumber: number, freeEpisodes: number) => boolean
  unlockEpisodeWithCoins: (
    slug: string,
    dramaTitle: string,
    episodeNumber: number,
    price: number
  ) => { ok: boolean; reason?: string }
  completeDemoCheckout: (params: {
    kind: 'coin' | 'vip'
    itemName: string
    amountTry: number
    paidCoins?: number
    bonusCoins?: number
    cardLast4?: string
  }) => CheckoutResultState
  failDemoCheckout: (params: {
    kind: 'coin' | 'vip'
    itemName: string
    amountTry: number
    errorReason: string
  }) => CheckoutResultState
  lastCheckoutResult: CheckoutResultState | null
  invoices: InvoiceRecord[]
  vipSubscription: VipSubscriptionState
  cancelVipSubscription: () => void
  watchHistory: WatchProgressItem[]
  recordWatchProgress: (slug: string, episode: number, progressPercent: number) => void
  ledger: LedgerEntry[]
  devices: DeviceSession[]
  revokeDevice: (id: string) => void
  adminAuditLog: AdminAuditRecord[]
  addAdminSupportAction: (entry: Omit<AdminAuditRecord, 'id' | 'date' | 'operator'>) => void
  dramaPublishStatus: Record<string, PublishStatus>
  setDramaPublishStatus: (slug: string, status: PublishStatus) => void
  skeletonPreview: boolean
  setSkeletonPreview: (val: boolean) => void
  showToast: (text: string, variant?: ToastVariant) => void
  searchQuery: string
  setSearchQuery: (q: string) => void
  searchModalOpen: boolean
  setSearchModalOpen: (open: boolean) => void
  notifications: NotificationItem[]
  unreadNotificationCount: number
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  preloaderVisible: boolean
  triggerPreloader: () => void
  closePreloader: () => void
  language: 'TR' | 'EN'
  setLanguage: (lang: 'TR' | 'EN') => void
  tourActive: boolean
  tourStep: number
  startTour: () => void
  stopTour: () => void
  setTourStep: (step: number) => void
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Yeni Bölüm Yayında',
    body: 'Boğazın Varisi — 7. Bölüm "Yönetim Kurulu Krizi" şimdi izlemeye açık.',
    time: '12 dk önce',
    read: false,
    link: '/izle/bogazin-varisi/7',
    accent: 'brand',
  },
  {
    id: 'notif-2',
    title: 'Hoş Geldin 50 Bonus Coin Tanımlandı',
    body: 'Bonus bakiyenle dilediğin 3 kilitli bölümü hemen açabilirsin.',
    time: '2 saat önce',
    read: false,
    link: '/magaza',
    accent: 'vip',
  },
  {
    id: 'notif-3',
    title: 'VIP Avantajların Aktif',
    body: 'Reklamsız 1080p Full HD akış ve yeni AI Özel serilere erken erişim seni bekliyor.',
    time: 'Dün',
    read: false,
    link: '/kesfet?type=AiGenerated',
    accent: 'ai',
  },
]

const AppContext = createContext<AppContextValue | undefined>(undefined)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast()
  const [role, setRoleState] = useState<UserRole>('guest')
  const [paidCoins, setPaidCoins] = useState<number>(235)
  const [bonusCoins, setBonusCoins] = useState<number>(85)
  const [favorites, setFavorites] = useState<string[]>([
    'bogazin-varisi',
    'neo-istanbul-2049',
    'altin-kafesin-anahtari',
  ])
  const [unlockedEpisodes, setUnlockedEpisodes] = useState<Record<string, number[]>>({
    'bogazin-varisi': [6],
    'altin-kafesin-anahtari': [6],
  })
  const [watchHistory, setWatchHistory] = useState<WatchProgressItem[]>([
    { slug: 'bogazin-varisi', episode: 4, progressPercent: 68, updatedAt: 'Bugün, 13:50' },
    { slug: 'sozlesmeli-ask-levent', episode: 3, progressPercent: 42, updatedAt: 'Dün, 23:10' },
    { slug: 'neo-istanbul-2049', episode: 2, progressPercent: 84, updatedAt: '17 Ara, 21:05' },
    { slug: 'altin-kafesin-anahtari', episode: 6, progressPercent: 25, updatedAt: '16 Ara, 19:30' },
  ])
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER)
  const [devices, setDevices] = useState<DeviceSession[]>(INITIAL_DEVICES)
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES)
  const [lastCheckoutResult, setLastCheckoutResult] = useState<CheckoutResultState | null>(null)
  const [vipSubscription, setVipSubscription] = useState<VipSubscriptionState>({
    active: false,
    planName: 'DiziReels VIP Aylık',
    renewalDate: '19 Oca 2027',
    priceTry: 189.9,
  })
  const [adminAuditLog, setAdminAuditLog] = useState<AdminAuditRecord[]>(INITIAL_ADMIN_AUDIT)
  const [dramaPublishStatus, setDramaPublishStatusState] = useState<Record<string, PublishStatus>>({
    'yedi-kapi-oteli': 'Yayında',
    'ayna-evreni-ask': 'Taslak',
  })
  const [skeletonPreview, setSkeletonPreview] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS)
  const [preloaderVisible, setPreloaderVisible] = useState<boolean>(true)
  const [language, setLanguageState] = useState<'TR' | 'EN'>('TR')
  const [tourActive, setTourActive] = useState<boolean>(false)
  const [tourStep, setTourStep] = useState<number>(0)

  const startTour = useCallback(() => {
    setTourStep(0)
    setTourActive(true)
  }, [])

  const stopTour = useCallback(() => {
    setTourActive(false)
  }, [])

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  )

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    showToast('Tüm bildirimler okundu olarak işaretlendi.', 'info')
  }, [showToast])

  const triggerPreloader = useCallback(() => {
    setPreloaderVisible(true)
  }, [])

  const closePreloader = useCallback(() => {
    setPreloaderVisible(false)
  }, [])

  const setLanguage = useCallback(
    (lang: 'TR' | 'EN') => {
      setLanguageState(lang)
      showToast(
        lang === 'TR'
          ? 'Arayüz dili Türkçe (TR) olarak seçildi.'
          : 'UI Language preview switched to English (EN).',
        'info'
      )
    },
    [showToast]
  )

  const setRole = useCallback(
    (nextRole: UserRole, options?: { silent?: boolean }) => {
      setRoleState(nextRole)
      if (nextRole === 'vip') {
        setVipSubscription((prev) => ({
          ...prev,
          active: true,
          canceledAt: undefined,
        }))
      }
      if (!options?.silent) {
        const label =
          nextRole === 'guest'
            ? 'Misafir görünümüne geçildi'
            : nextRole === 'vip'
            ? 'VIP Üye görünümüne geçildi — Tüm bölümler açık'
            : nextRole === 'admin'
            ? 'Admin rolüne geçildi — Yönetim paneli aktif'
            : 'Standart Üye görünümüne geçildi'
        showToast(label, 'info')
      }
    },
    [showToast]
  )

  const user = useMemo(() => {
    if (role === 'guest') return null
    if (role === 'admin') {
      return {
        name: 'Yönetici Hesabı',
        email: 'admin@dizireels.tr',
        avatarInitials: 'AD',
      }
    }
    return {
      name: role === 'vip' ? 'Selin Demir (VIP)' : 'Samet Yılmaz',
      email: role === 'vip' ? 'selin.vip@dizireels.tr' : 'samet@dizireels.tr',
      avatarInitials: role === 'vip' ? 'SD' : 'SY',
    }
  }, [role])

  const totalCoins = paidCoins + bonusCoins

  const toggleFavorite = (slug: string) => {
    if (role === 'guest') {
      showToast('Listene eklemek için giriş yapmalısın.', 'warning')
      return
    }
    setFavorites((prev) => {
      const exists = prev.includes(slug)
      showToast(
        exists ? 'Dizi listenden çıkarıldı.' : 'Dizi "Listem" koleksiyonuna eklendi.',
        exists ? 'info' : 'success'
      )
      return exists ? prev.filter((s) => s !== slug) : [slug, ...prev]
    })
  }

  const isEpisodeUnlocked = (slug: string, episodeNumber: number, freeEpisodes: number) => {
    if (episodeNumber <= freeEpisodes) return true
    if (role === 'vip' || role === 'admin') return true
    return Boolean(unlockedEpisodes[slug]?.includes(episodeNumber))
  }

  const unlockEpisodeWithCoins = (
    slug: string,
    dramaTitle: string,
    episodeNumber: number,
    price: number
  ) => {
    if (role === 'guest') {
      return { ok: false, reason: 'Bölüm açmak için önce giriş yapmalısınız.' }
    }
    if (totalCoins < price) {
      return { ok: false, reason: 'Yetersiz Coin bakiyesi. Mağazadan Coin yükleyebilirsiniz.' }
    }

    let usedBucket: 'Bonus' | 'Paid' = 'Bonus'
    if (bonusCoins >= price) {
      setBonusCoins((b) => b - price)
      usedBucket = 'Bonus'
    } else if (bonusCoins > 0) {
      const remainder = price - bonusCoins
      setBonusCoins(0)
      setPaidCoins((p) => p - remainder)
      usedBucket = 'Paid'
    } else {
      setPaidCoins((p) => p - price)
      usedBucket = 'Paid'
    }

    setUnlockedEpisodes((prev) => ({
      ...prev,
      [slug]: [...(prev[slug] || []), episodeNumber],
    }))

    setLedger((prev) => [
      {
        id: `tx-${Date.now()}`,
        date: 'Az önce',
        type: 'Bölüm Açma',
        coinBucket: usedBucket,
        amount: -price,
        description: `${dramaTitle} — ${episodeNumber}. Bölüm`,
      },
      ...prev,
    ])

    showToast(`${episodeNumber}. Bölüm ${price} Coin ile açıldı!`, 'success')
    return { ok: true }
  }

  const completeDemoCheckout: AppContextValue['completeDemoCheckout'] = ({
    kind,
    itemName,
    amountTry,
    paidCoins: addPaid = 0,
    bonusCoins: addBonus = 0,
    cardLast4 = '4242',
  }) => {
    const orderId = `DR-2026-${Math.floor(10000 + Math.random() * 89999)}`
    const nowLabel = '19 Ara 2026, Az önce'

    if (role === 'guest') {
      setRoleState(kind === 'vip' ? 'vip' : 'member')
    } else if (kind === 'vip' && role !== 'admin') {
      setRoleState('vip')
    }

    if (kind === 'coin') {
      setPaidCoins((p) => p + addPaid)
      setBonusCoins((b) => b + addBonus)
      const entries: LedgerEntry[] = [
        {
          id: `tx-p-${Date.now()}`,
          date: 'Az önce (Demo)',
          type: 'Yükleme',
          coinBucket: 'Paid',
          amount: addPaid,
          description: `${itemName} — Sipariş #${orderId}`,
        },
      ]
      if (addBonus > 0) {
        entries.unshift({
          id: `tx-b-${Date.now() + 1}`,
          date: 'Az önce (Demo)',
          type: 'Bonus',
          coinBucket: 'Bonus',
          amount: addBonus,
          description: `${itemName} — Bonus Coin`,
        })
      }
      setLedger((prev) => [...entries, ...prev])
    } else {
      const vipBonus = itemName.includes('Yıllık') ? 200 : 100
      setBonusCoins((b) => b + vipBonus)
      setVipSubscription({
        active: true,
        planName: itemName,
        renewalDate: itemName.includes('Yıllık') ? '19 Ara 2027' : '19 Oca 2027',
        priceTry: amountTry,
      })
      setLedger((prev) => [
        {
          id: `tx-vip-${Date.now()}`,
          date: 'Az önce (Demo)',
          type: 'VIP Hediye',
          coinBucket: 'Bonus',
          amount: vipBonus,
          description: `${itemName} — Hoş Geldin Bonus`,
        },
        ...prev,
      ])
    }

    setInvoices((prev) => [
      {
        id: orderId,
        date: nowLabel,
        itemName:
          kind === 'coin'
            ? `${itemName} (${addPaid} Paid + ${addBonus} Bonus Coin)`
            : itemName,
        category: kind === 'coin' ? 'Coin Paketi' : 'VIP Abonelik',
        amountTry,
        status: 'Ödendi',
        paymentMethod: `Demo Kart •••• ${cardLast4}`,
      },
      ...prev,
    ])

    setAdminAuditLog((prev) => [
      {
        id: `AUD-${Math.floor(9100 + Math.random() * 899)}`,
        date: nowLabel,
        userEmail: user?.email || 'yeni.uye@dizireels.tr',
        actionType: kind === 'coin' ? 'Satın Alma' : 'VIP Abonelik',
        coinBucket: kind === 'coin' ? 'Paid' : 'Bonus',
        coinDelta: kind === 'coin' ? addPaid + addBonus : itemName.includes('Yıllık') ? 200 : 100,
        amountTry,
        operator: 'Sistem (Web Checkout)',
        reason: `${itemName} — Sipariş #${orderId}`,
        status: 'Tamamlandı',
      },
      ...prev,
    ])

    const result: CheckoutResultState = {
      status: 'success',
      orderId,
      itemName,
      kind,
      paidCoins: addPaid,
      bonusCoins: kind === 'vip' ? (itemName.includes('Yıllık') ? 200 : 100) : addBonus,
      amountTry,
      date: nowLabel,
    }
    setLastCheckoutResult(result)
    showToast('Demo ödeme işlemi tamamlandı.', 'success')
    return result
  }

  const failDemoCheckout: AppContextValue['failDemoCheckout'] = ({
    kind,
    itemName,
    amountTry,
    errorReason,
  }) => {
    const result: CheckoutResultState = {
      status: 'failed',
      orderId: `DR-ERR-${Math.floor(10000 + Math.random() * 89999)}`,
      itemName,
      kind,
      amountTry,
      date: '19 Ara 2026, Az önce',
      errorReason,
    }
    setLastCheckoutResult(result)
    showToast('Demo ödeme başarısız olarak simüle edildi.', 'error')
    return result
  }

  const cancelVipSubscription = () => {
    setVipSubscription((prev) => ({
      ...prev,
      active: false,
      canceledAt: '19 Ara 2026',
    }))
    if (role === 'vip') {
      setRoleState('member')
    }
    showToast('VIP abonelik yenilemesi iptal edildi.', 'info')
  }

  const recordWatchProgress = (slug: string, episode: number, progressPercent: number) => {
    setWatchHistory((prev) => {
      const filtered = prev.filter((item) => item.slug !== slug)
      return [{ slug, episode, progressPercent, updatedAt: 'Az önce' }, ...filtered]
    })
  }

  const revokeDevice = (id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id))
    showToast('Cihaz oturumu sonlandırıldı.', 'info')
  }

  const addAdminSupportAction: AppContextValue['addAdminSupportAction'] = (entry) => {
    const record: AdminAuditRecord = {
      ...entry,
      id: `AUD-${Math.floor(9100 + Math.random() * 899)}`,
      date: '19 Ara 2026, Az önce',
      operator: 'admin@dizireels.tr',
    }
    setAdminAuditLog((prev) => [record, ...prev])
    showToast('İşlem denetim günlüğüne (Audit Log) kaydedildi.', 'success')
  }

  const setDramaPublishStatus = (slug: string, status: PublishStatus) => {
    setDramaPublishStatusState((prev) => ({ ...prev, [slug]: status }))
    showToast(`İçerik yayın durumu "${status}" olarak güncellendi.`, 'info')
  }

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        user,
        paidCoins,
        bonusCoins,
        totalCoins,
        favorites,
        toggleFavorite,
        unlockedEpisodes,
        isEpisodeUnlocked,
        unlockEpisodeWithCoins,
        completeDemoCheckout,
        failDemoCheckout,
        lastCheckoutResult,
        invoices,
        vipSubscription,
        cancelVipSubscription,
        watchHistory,
        recordWatchProgress,
        ledger,
        devices,
        revokeDevice,
        adminAuditLog,
        addAdminSupportAction,
        dramaPublishStatus,
        setDramaPublishStatus,
        skeletonPreview,
        setSkeletonPreview,
        showToast,
        searchQuery,
        setSearchQuery,
        searchModalOpen,
        setSearchModalOpen,
        notifications,
        unreadNotificationCount,
        markNotificationRead,
        markAllNotificationsRead,
        preloaderVisible,
        triggerPreloader,
        closePreloader,
        language,
        setLanguage,
        tourActive,
        tourStep,
        startTour,
        stopTour,
        setTourStep,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
