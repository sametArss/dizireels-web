export type UserRole = 'guest' | 'member' | 'vip' | 'admin'
export type PublishStatus = 'Yayında' | 'Taslak' | 'Arşiv'
export type ContentType = 'Original' | 'Lisanslı' | 'AiGenerated'
export type AccessModel = 'Ücretsiz' | 'Coin' | 'VIP'
export type DramaCategory =
  | 'Trendler'
  | 'Romantik'
  | 'İntikam'
  | 'CEO'
  | 'Gerilim'
  | 'AI Özel'

export type ToastVariant = 'success' | 'info' | 'warning' | 'error'

export interface CastMember {
  name: string
  role: string
  avatar: string
}

export interface EpisodeItem {
  number: number
  title: string
  duration: string
  durationSeconds: number
  access: 'free' | 'coin' | 'vip'
  coinPrice: number
  synopsis: string
}

export interface Drama {
  id: string
  slug: string
  title: string
  tagline: string
  synopsis: string
  year: number
  rating: number
  ageRating: '13+' | '16+' | '18+'
  contentType: ContentType
  accessModel: AccessModel
  categories: DramaCategory[]
  totalEpisodes: number
  freeEpisodes: number
  views: string
  viewsNumeric: number
  posterUrl: string
  backdropUrl: string
  accentGradient: string
  featured?: boolean
  cast: CastMember[]
  episodeDurationAvg: string
}

export interface CoinPackage {
  id: string
  name: string
  paidCoins: number
  bonusCoins: number
  bonusPercent: number
  priceTry: number
  popular?: boolean
  tag?: string
}

export interface VipPlan {
  id: string
  name: string
  period: 'monthly' | 'yearly'
  priceTry: number
  monthlyEquivalentTry: number
  savingsPercent?: number
  highlight?: boolean
  features: string[]
}

export interface LedgerEntry {
  id: string
  date: string
  type: 'Yükleme' | 'Bölüm Açma' | 'Bonus' | 'VIP Hediye'
  coinBucket: 'Paid' | 'Bonus'
  amount: number
  description: string
}

export interface DeviceSession {
  id: string
  device: string
  browser: string
  location: string
  lastActive: string
  current: boolean
}

export interface InvoiceRecord {
  id: string
  date: string
  itemName: string
  category: 'Coin Paketi' | 'VIP Abonelik'
  amountTry: number
  status: 'Ödendi' | 'İade Edildi'
  paymentMethod: string
}

export interface AdminAuditRecord {
  id: string
  date: string
  userEmail: string
  actionType: 'Satın Alma' | 'VIP Abonelik' | 'İade' | 'Manuel Coin Destek'
  coinBucket?: 'Paid' | 'Bonus'
  coinDelta?: number
  amountTry?: number
  operator: string
  reason: string
  status: 'Tamamlandı' | 'İade Edildi' | 'Onaylandı'
}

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
