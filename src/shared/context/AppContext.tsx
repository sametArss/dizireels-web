import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react'
import {
  INITIAL_DEVICES,
  INITIAL_LEDGER,
} from '../../features/catalog/data/mockDramas'
import {
  INITIAL_ADMIN_AUDIT,
  INITIAL_INVOICES,
} from '../../features/admin/data/mockAdminAndBilling'
import { useToast } from './ToastContext'
import {
  AdminAuditRecord,
  CheckoutResultState,
  DeviceSession,
  InvoiceRecord,
  LedgerEntry,
  NotificationItem,
  PublishStatus,
  ToastVariant,
  UserRole,
  VipSubscriptionState,
  WatchProgressItem,
} from '../types'

export type {
  UserRole,
  PublishStatus,
  NotificationItem,
  WatchProgressItem,
  CheckoutResultState,
  VipSubscriptionState,
}

const STORAGE_KEY = 'dizireels_state_v1'

interface PersistedState {
  role: UserRole
  paidCoins: number
  bonusCoins: number
  favorites: string[]
  unlockedEpisodes: Record<string, number[]>
  watchHistory: WatchProgressItem[]
  dailyBonusClaimedDate: string | null
}

function loadPersistedState(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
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
  dailyBonusClaimed: boolean
  claimDailyBonus: () => void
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
  completeCheckout: (params: {
    kind: 'coin' | 'vip'
    itemName: string
    amountTry: number
    paidCoins?: number
    bonusCoins?: number
    cardLast4?: string
  }) => CheckoutResultState
  failCheckout: (params: {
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
  const persisted = useMemo(() => loadPersistedState(), [])

  const [role, setRoleState] = useState<UserRole>(persisted.role || 'guest')
  const [paidCoins, setPaidCoins] = useState<number>(persisted.paidCoins ?? 235)
  const [bonusCoins, setBonusCoins] = useState<number>(persisted.bonusCoins ?? 85)
  const [favorites, setFavorites] = useState<string[]>(
    persisted.favorites || ['bogazin-varisi', 'neo-istanbul-2049', 'altin-kafesin-anahtari']
  )
  const [unlockedEpisodes, setUnlockedEpisodes] = useState<Record<string, number[]>>(
    persisted.unlockedEpisodes || {
      'bogazin-varisi': [6],
      'altin-kafesin-anahtari': [6],
    }
  )
  const [watchHistory, setWatchHistory] = useState<WatchProgressItem[]>(
    persisted.watchHistory || [
      { slug: 'bogazin-varisi', episode: 4, progressPercent: 68, updatedAt: 'Bugün, 13:50' },
      { slug: 'sozlesmeli-ask-levent', episode: 3, progressPercent: 42, updatedAt: 'Dün, 23:10' },
      { slug: 'neo-istanbul-2049', episode: 2, progressPercent: 84, updatedAt: '17 Ara, 21:05' },
      { slug: 'altin-kafesin-anahtari', episode: 6, progressPercent: 25, updatedAt: '16 Ara, 19:30' },
    ]
  )
  const [dailyBonusClaimedDate, setDailyBonusClaimedDate] = useState<string | null>(
    persisted.dailyBonusClaimedDate ?? null
  )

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

  // Persist user session & library cleanly to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        role,
        paidCoins,
        bonusCoins,
        favorites,
        unlockedEpisodes,
        watchHistory,
        dailyBonusClaimedDate,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore storage quota errors
    }
  }, [role, paidCoins, bonusCoins, favorites, unlockedEpisodes, watchHistory, dailyBonusClaimedDate])

  const todayKey = new Date().toISOString().slice(0, 10)
  const dailyBonusClaimed = dailyBonusClaimedDate === todayKey

  const claimDailyBonus = useCallback(() => {
    if (dailyBonusClaimed) {
      showToast('Bugünkü günlük ödülünü zaten aldın. Yarın tekrar uğra!', 'info')
      return
    }
    if (role === 'guest') {
      setRoleState('member')
    }
    setBonusCoins((b) => b + 15)
    setDailyBonusClaimedDate(todayKey)
    setLedger((prev) => [
      {
        id: `tx-daily-${Date.now()}`,
        date: 'Az önce',
        type: 'Bonus',
        coinBucket: 'Bonus',
        amount: 15,
        description: 'Günlük Giriş Ödülü (+15 Bonus Coin)',
      },
      ...prev,
    ])
    showToast('Harika! +15 Bonus Coin cüzdanına eklendi.', 'success')
  }, [dailyBonusClaimed, role, todayKey, showToast])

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
          ? 'Arayüz dili Türkçe (TR) olarak ayarlandı.'
          : 'Interface language set to English (EN).',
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
            ? 'Oturumunuz kapatıldı.'
            : nextRole === 'vip'
            ? 'VIP üyeliğiniz aktif — Tüm bölümler açık.'
            : nextRole === 'admin'
            ? 'Yönetici oturumu açıldı.'
            : 'DiziReels hesabınıza giriş yapıldı.'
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

  const completeCheckout: AppContextValue['completeCheckout'] = ({
    kind,
    itemName,
    amountTry,
    paidCoins: addPaid = 0,
    bonusCoins: addBonus = 0,
    cardLast4 = '4242',
  }) => {
    const orderId = `DR-2026-${Math.floor(10000 + Math.random() * 89999)}`
    const nowLabel = 'Az önce'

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
          date: nowLabel,
          type: 'Yükleme',
          coinBucket: 'Paid',
          amount: addPaid,
          description: `${itemName} — Sipariş #${orderId}`,
        },
      ]
      if (addBonus > 0) {
        entries.unshift({
          id: `tx-b-${Date.now() + 1}`,
          date: nowLabel,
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
          date: nowLabel,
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
        paymentMethod: `Kredi Kartı •••• ${cardLast4}`,
      },
      ...prev,
    ])

    setAdminAuditLog((prev) => [
      {
        id: `AUD-${Math.floor(9100 + Math.random() * 899)}`,
        date: nowLabel,
        userEmail: user?.email || 'uye@dizireels.tr',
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
    showToast('Ödeme işleminiz başarıyla tamamlandı.', 'success')
    return result
  }

  const failCheckout: AppContextValue['failCheckout'] = ({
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
      date: 'Az önce',
      errorReason,
    }
    setLastCheckoutResult(result)
    showToast('Ödeme işlemi tamamlanamadı.', 'error')
    return result
  }

  const cancelVipSubscription = () => {
    setVipSubscription((prev) => ({
      ...prev,
      active: false,
      canceledAt: 'Bugün',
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
      date: 'Az önce',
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
        dailyBonusClaimed,
        claimDailyBonus,
        favorites,
        toggleFavorite,
        unlockedEpisodes,
        isEpisodeUnlocked,
        unlockEpisodeWithCoins,
        completeCheckout,
        failCheckout,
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
