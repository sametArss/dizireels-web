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

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'DR-2026-88412',
    date: '17 Ara 2026, 19:02',
    itemName: 'Binge Paketi (500 Paid + 125 Bonus Coin)',
    category: 'Coin Paketi',
    amountTry: 149.9,
    status: 'Ödendi',
    paymentMethod: 'Kredi Kartı •••• 4242',
  },
  {
    id: 'DR-2026-79104',
    date: '19 Kas 2026, 14:15',
    itemName: 'DiziReels VIP Aylık Abonelik',
    category: 'VIP Abonelik',
    amountTry: 189.9,
    status: 'Ödendi',
    paymentMethod: 'Kredi Kartı •••• 4242',
  },
  {
    id: 'DR-2026-64320',
    date: '02 Eki 2026, 21:44',
    itemName: 'Başlangıç Paketi (150 Paid + 15 Bonus Coin)',
    category: 'Coin Paketi',
    amountTry: 49.9,
    status: 'Ödendi',
    paymentMethod: 'Kredi Kartı •••• 4242',
  },
]

export const INITIAL_ADMIN_AUDIT: AdminAuditRecord[] = [
  {
    id: 'AUD-9045',
    date: '19 Ara 2026, 14:10',
    userEmail: 'selin.vip@dizireels.tr',
    actionType: 'VIP Abonelik',
    amountTry: 1499.9,
    operator: 'Sistem (Web Checkout)',
    reason: 'Yıllık VIP abonelik aktivasyonu',
    status: 'Tamamlandı',
  },
  {
    id: 'AUD-9044',
    date: '19 Ara 2026, 12:35',
    userEmail: 'mert.k@ornek.com',
    actionType: 'Manuel Coin Destek',
    coinBucket: 'Bonus',
    coinDelta: 45,
    operator: 'admin@dizireels.tr',
    reason: 'Destek talebi #4412 — 12. bölüm oynatma kesintisi telafisi',
    status: 'Onaylandı',
  },
  {
    id: 'AUD-9043',
    date: '18 Ara 2026, 20:18',
    userEmail: 'ayse.demir@ornek.com',
    actionType: 'Satın Alma',
    coinBucket: 'Paid',
    coinDelta: 1200,
    amountTry: 329.9,
    operator: 'Sistem (Web Checkout)',
    reason: 'Sinema Paketi web siparişi',
    status: 'Tamamlandı',
  },
  {
    id: 'AUD-9042',
    date: '18 Ara 2026, 16:05',
    userEmail: 'burak.t@ornek.com',
    actionType: 'İade',
    amountTry: -149.9,
    operator: 'admin@dizireels.tr',
    reason: 'Destek talebi #4398 — Mükerrer çekim iadesi (Coin kullanılmamış)',
    status: 'İade Edildi',
  },
  {
    id: 'AUD-9041',
    date: '17 Ara 2026, 19:02',
    userEmail: 'samet@dizireels.tr',
    actionType: 'Satın Alma',
    coinBucket: 'Paid',
    coinDelta: 500,
    amountTry: 149.9,
    operator: 'Sistem (Web Checkout)',
    reason: 'Binge Paketi web siparişi',
    status: 'Tamamlandı',
  },
]

export const DAILY_VIEWS_TREND = [
  { day: '06 Ara', viewsK: 820 },
  { day: '07 Ara', viewsK: 910 },
  { day: '08 Ara', viewsK: 875 },
  { day: '09 Ara', viewsK: 960 },
  { day: '10 Ara', viewsK: 1040 },
  { day: '11 Ara', viewsK: 1120 },
  { day: '12 Ara', viewsK: 1290 },
  { day: '13 Ara', viewsK: 1410 },
  { day: '14 Ara', viewsK: 1380 },
  { day: '15 Ara', viewsK: 1260 },
  { day: '16 Ara', viewsK: 1340 },
  { day: '17 Ara', viewsK: 1490 },
  { day: '18 Ara', viewsK: 1580 },
  { day: '19 Ara', viewsK: 1690 },
]

export const EPISODE_DROPOFF_FUNNEL = [
  { ep: '1. Böl', retention: 100, paywall: false },
  { ep: '2. Böl', retention: 88, paywall: false },
  { ep: '3. Böl', retention: 81, paywall: false },
  { ep: '4. Böl', retention: 76, paywall: false },
  { ep: '5. Böl', retention: 72, paywall: false },
  { ep: '6. Böl', retention: 34, paywall: true },
  { ep: '7. Böl', retention: 31, paywall: true },
  { ep: '8. Böl', retention: 29, paywall: true },
  { ep: '9. Böl', retention: 27, paywall: true },
  { ep: '10. Böl', retention: 25, paywall: true },
]
