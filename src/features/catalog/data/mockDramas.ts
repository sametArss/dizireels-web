export type ContentType = 'Original' | 'Lisanslı' | 'AiGenerated'
export type AccessModel = 'Ücretsiz' | 'Coin' | 'VIP'
export type DramaCategory =
  | 'Trendler'
  | 'Romantik'
  | 'İntikam'
  | 'CEO'
  | 'Gerilim'
  | 'AI Özel'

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

export const CATEGORIES: DramaCategory[] = [
  'Trendler',
  'Romantik',
  'İntikam',
  'CEO',
  'Gerilim',
  'AI Özel',
]

const EPISODE_TITLES = [
  'Gece Yarısı İmzası',
  'Kırık Kadeh',
  'Asansördeki Yabancı',
  'Geri Dönüşü Olmayan Teklif',
  'Sırların Odası',
  'Bozulan Yemin',
  'Yönetim Kurulu Krizi',
  'Boğazda Sessiz Hesaplaşma',
  'Saklanan Miras',
  'İkinci Şans Yok',
  'Sahte Nişanlı',
  'Kameraların Arkası',
  'Beklenmedik Tanık',
  'Kırmızı Zarf',
  'Son Uyarı',
  'Çatı Katında Yüzleşme',
  'Kayıp Sözleşme',
  'Gölgedeki Ortak',
  'Fırtına Öncesi',
  'Maskeler Düşerken',
]

export function generateEpisodes(drama: Drama): EpisodeItem[] {
  const episodes: EpisodeItem[] = []
  for (let i = 1; i <= drama.totalEpisodes; i++) {
    const isFree = i <= drama.freeEpisodes
    const isVipOnly = !isFree && drama.accessModel === 'VIP' && i % 4 === 0
    const titleBase = EPISODE_TITLES[(i - 1) % EPISODE_TITLES.length]
    const mins = 1 + (i % 2)
    const secs = 18 + ((i * 13) % 40)
    episodes.push({
      number: i,
      title: `${i}. Bölüm — ${titleBase}`,
      duration: `0${mins}:${secs < 10 ? '0' + secs : secs}`,
      durationSeconds: mins * 60 + secs,
      access: isFree ? 'free' : isVipOnly ? 'vip' : 'coin',
      coinPrice: isFree ? 0 : 15,
      synopsis: `${drama.title} dizisinin ${i}. bölümünde gerilim tırmanıyor; karakterler geçmişle yüzleşirken kritik bir karar eşiğine geliyor.`,
    })
  }
  return episodes
}

export const MOCK_DRAMAS: Drama[] = [
  {
    id: 'drm-1',
    slug: 'bogazin-varisi',
    title: 'Boğazın Varisi',
    tagline: 'Bir gecede elinden alınan imparatorluğu geri almak için 60 bölümü var.',
    synopsis:
      'İstanbul’un en köklü holdinglerinden Karan Grup’un gizli varisi Selin, üvey ailesi tarafından kurulan kumpasla her şeyini kaybeder. Üç yıl sonra bambaşka bir kimlikle yönetim kuruluna geri döndüğünde, karşısında yalnızca eski nişanlısı değil, karanlık bir aile sırrı da vardır.',
    year: 2026,
    rating: 9.4,
    ageRating: '16+',
    contentType: 'Original',
    accessModel: 'Coin',
    categories: ['Trendler', 'İntikam', 'CEO'],
    totalEpisodes: 60,
    freeEpisodes: 5,
    views: '4.8M',
    viewsNumeric: 4800000,
    posterUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#2A101B] via-[#13131E] to-[#08080C]',
    featured: true,
    episodeDurationAvg: '1 dk 45 sn',
    cast: [
      {
        name: 'Derin Aksoy',
        role: 'Selin Karan',
        avatar:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Kaan Demirtaş',
        role: 'Emir Soylu',
        avatar:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Aylin Karaca',
        role: 'Nazan Karan',
        avatar:
          'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Mert Yalçın',
        role: 'Hakan Arslan',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-2',
    slug: 'sozlesmeli-ask-levent',
    title: 'Sözleşmeli Aşk: 42. Kat',
    tagline: 'Aşk yasaktı. Sözleşmede 12 madde vardı, ikisi de ilkini bozdu.',
    synopsis:
      'Levent’in en prestijli yatırım bankasının acımasız CEO’su Kerem, dedesinin vasiyetini yerine getirmek için 90 günlük bir evlilik sözleşmesine ihtiyaç duyar. Seçtiği mimar Defne’nin ise kendi borçlarından kurtulmak için tek bir gecesi vardır.',
    year: 2026,
    rating: 9.1,
    ageRating: '13+',
    contentType: 'Original',
    accessModel: 'VIP',
    categories: ['Trendler', 'Romantik', 'CEO'],
    totalEpisodes: 52,
    freeEpisodes: 5,
    views: '3.9M',
    viewsNumeric: 3900000,
    posterUrl:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#1B162C] via-[#12121D] to-[#08080C]',
    episodeDurationAvg: '1 dk 30 sn',
    cast: [
      {
        name: 'Ece Yılmaz',
        role: 'Defne Arı',
        avatar:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Burak Özkan',
        role: 'Kerem Alkan',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Seda Tunç',
        role: 'Melis Şahin',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-3',
    slug: 'neo-istanbul-2049',
    title: 'Neo-İstanbul: Hafıza Satıcısı',
    tagline: 'Anılarını satarsan, kimin hayatını yaşamaya başlarsın?',
    synopsis:
      '2049 İstanbul’unda zenginler travmalarını sildirip başkalarının mutlu anılarını satın alabiliyor. Genç bir hafıza teknisyeni olan Atlas, yanlışlıkla şehrin en güçlü savcısının işlediği cinayetin kaydını kendi zihnine yükler.',
    year: 2026,
    rating: 9.3,
    ageRating: '16+',
    contentType: 'AiGenerated',
    accessModel: 'Coin',
    categories: ['Trendler', 'Gerilim', 'AI Özel'],
    totalEpisodes: 40,
    freeEpisodes: 5,
    views: '2.7M',
    viewsNumeric: 2700000,
    posterUrl:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#22153A] via-[#131222] to-[#08080C]',
    episodeDurationAvg: '2 dk 05 sn',
    cast: [
      {
        name: 'AI Seslendirme — Caner Er',
        role: 'Atlas Vural',
        avatar:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'AI Seslendirme — İrem Kaya',
        role: 'Savcı Leyla',
        avatar:
          'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-4',
    slug: 'kirmizi-davetiye',
    title: 'Kırmızı Davetiye',
    tagline: 'Düğün gecesi gelen mesaj, beş yıllık yalanı tek cümlede yıktı.',
    synopsis:
      'Nişanlısının en yakın arkadaşıyla kurduğu ihaneti düğün salonunun kulisinde öğrenen Naz, töreni iptal etmek yerine nikah masasında herkesin önünde bambaşka bir adamın elini tutar.',
    year: 2025,
    rating: 8.9,
    ageRating: '16+',
    contentType: 'Original',
    accessModel: 'Coin',
    categories: ['Trendler', 'İntikam', 'Romantik'],
    totalEpisodes: 55,
    freeEpisodes: 5,
    views: '3.4M',
    viewsNumeric: 3400000,
    posterUrl:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#2D1119] via-[#16111A] to-[#08080C]',
    episodeDurationAvg: '1 dk 40 sn',
    cast: [
      {
        name: 'Zeynep Koç',
        role: 'Naz Yıldırım',
        avatar:
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Arda Çelik',
        role: 'Sinan Korkmaz',
        avatar:
          'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-5',
    slug: 'gece-vardiyasi-acil',
    title: 'Gece Vardiyası: 03:17',
    tagline: 'Acil servise getirilen kimliksiz hasta, doktorun kayıp kardeşiydi.',
    synopsis:
      'İstanbul’un en yoğun travma merkezinde nöbet tutan Cerrah Emre, bir trafik kazası sonrası getirilen hastanın cebinde kendi çocukluk fotoğrafını bulur. O gece hastane kapıları dışarıdan kilitlenir.',
    year: 2026,
    rating: 9.0,
    ageRating: '18+',
    contentType: 'Lisanslı',
    accessModel: 'VIP',
    categories: ['Gerilim', 'Trendler'],
    totalEpisodes: 45,
    freeEpisodes: 5,
    views: '2.1M',
    viewsNumeric: 2100000,
    posterUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#0E1E2B] via-[#10131C] to-[#08080C]',
    episodeDurationAvg: '1 dk 55 sn',
    cast: [
      {
        name: 'Onur Şen',
        role: 'Dr. Emre Kılıç',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Buse Aydın',
        role: 'Dr. Pelin Akın',
        avatar:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-6',
    slug: 'milyarderin-gizli-asistani',
    title: 'Milyarderin Gizli Asistanı',
    tagline: 'Kahvesini iki şekerli içerdi. Ta ki asistanının kim olduğunu öğrenene kadar.',
    synopsis:
      'Teknoloji devi Aras Holding’in içine sızmak için yönetici asistanı kılığına giren gazeteci Mira, patronu Demir’in aslında babasının masumiyetini kanıtlayacak tek kişi olduğunu fark eder.',
    year: 2025,
    rating: 8.8,
    ageRating: '13+',
    contentType: 'Lisanslı',
    accessModel: 'Ücretsiz',
    categories: ['CEO', 'Romantik'],
    totalEpisodes: 36,
    freeEpisodes: 36,
    views: '5.2M',
    viewsNumeric: 5200000,
    posterUrl:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#1D1B29] via-[#12121B] to-[#08080C]',
    episodeDurationAvg: '1 dk 35 sn',
    cast: [
      {
        name: 'Ceren Bal',
        role: 'Mira Soykan',
        avatar:
          'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Tuna Erdem',
        role: 'Demir Aras',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-7',
    slug: 'yedi-kapi-oteli',
    title: 'Yedi Kapı Oteli',
    tagline: 'Karaköy’ün en eski butik otelinde 7. kat yalnızca seçilmiş misafirlere açılır.',
    synopsis:
      'Yapay zeka destekli sinematik evrende geçen bu psikolojik gerilimde, her bölümde başka bir misafirin gizli günahı otelin kameraları tarafından açığa çıkarılır. Otel müdürü ise oyunu dışarıdan izleyen tek kişidir.',
    year: 2026,
    rating: 9.2,
    ageRating: '16+',
    contentType: 'AiGenerated',
    accessModel: 'VIP',
    categories: ['AI Özel', 'Gerilim'],
    totalEpisodes: 48,
    freeEpisodes: 5,
    views: '1.9M',
    viewsNumeric: 1900000,
    posterUrl:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#211338] via-[#121120] to-[#08080C]',
    episodeDurationAvg: '1 dk 50 sn',
    cast: [
      {
        name: 'AI Seslendirme — Alp Güneş',
        role: 'Otel Müdürü',
        avatar:
          'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-8',
    slug: 'altin-kafesin-anahtari',
    title: 'Altın Kafesin Anahtarı',
    tagline: 'Boşanma protokolünü imzaladığı gün, kocasının tüm hisselerini devraldı.',
    synopsis:
      'Yedi yıl boyunca küçümsenen ev hanımı Elif, aslında finans dünyasının efsanevi gizli fon yöneticisi "Kuzey"dir. Kocası onu terk ettiği gün, şirketinin en büyük alacaklısı olarak masaya oturur.',
    year: 2026,
    rating: 9.5,
    ageRating: '13+',
    contentType: 'Original',
    accessModel: 'Coin',
    categories: ['Trendler', 'İntikam', 'CEO'],
    totalEpisodes: 60,
    freeEpisodes: 5,
    views: '6.1M',
    viewsNumeric: 6100000,
    posterUrl:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#2B1F11] via-[#161419] to-[#08080C]',
    episodeDurationAvg: '1 dk 48 sn',
    cast: [
      {
        name: 'Dila Öztürk',
        role: 'Elif Akman',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Serkan Yavuz',
        role: 'Cem Akman',
        avatar:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-9',
    slug: 'ayna-evreni-ask',
    title: 'Ayna Evreni: Son Tren',
    tagline: 'Her gece 23:55 Marmaray seferinde paralel bir İstanbul açılıyor.',
    synopsis:
      'Yapay zeka görsel sanatçılarıyla üretilen bu bilimkurgu-romantik kısa dizide, kaybettiği sevgilisini başka bir zaman çizgisinde bulan Deniz, iki evren arasında 120 saniyelik randevulara çıkar.',
    year: 2026,
    rating: 8.9,
    ageRating: '13+',
    contentType: 'AiGenerated',
    accessModel: 'Ücretsiz',
    categories: ['AI Özel', 'Romantik'],
    totalEpisodes: 32,
    freeEpisodes: 32,
    views: '1.6M',
    viewsNumeric: 1600000,
    posterUrl:
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#1F1536] via-[#131222] to-[#08080C]',
    episodeDurationAvg: '1 dk 30 sn',
    cast: [
      {
        name: 'AI Seslendirme — Deniz Kurt',
        role: 'Deniz',
        avatar:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
  {
    id: 'drm-10',
    slug: 'sessiz-tanik-bebek',
    title: 'Sessiz Tanık: Bebek Sahili',
    tagline: 'Yalıdaki partiden sağ çıkan altı arkadaş, gerçeği denize gömdü.',
    synopsis:
      'Bir yıl sonra altı arkadaşın telefonuna aynı anda düşen 12 saniyelik bir video, o gece yalnız olmadıklarını gösterir. Her bölümde birinin sırrı açığa çıkar.',
    year: 2025,
    rating: 9.1,
    ageRating: '18+',
    contentType: 'Original',
    accessModel: 'Coin',
    categories: ['Gerilim', 'İntikam'],
    totalEpisodes: 50,
    freeEpisodes: 5,
    views: '2.9M',
    viewsNumeric: 2900000,
    posterUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=720&h=1280&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1920&h=1080&q=80',
    accentGradient: 'from-[#121D27] via-[#11131D] to-[#08080C]',
    episodeDurationAvg: '1 dk 52 sn',
    cast: [
      {
        name: 'Emirhan Polat',
        role: 'Barış Kaya',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
      },
      {
        name: 'Melisa Güler',
        role: 'Yasemin',
        avatar:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&h=200&q=80',
      },
    ],
  },
]

export const COIN_PACKAGES: CoinPackage[] = [
  {
    id: 'pkg-starter',
    name: 'Başlangıç Paketi',
    paidCoins: 150,
    bonusCoins: 15,
    bonusPercent: 10,
    priceTry: 49.9,
  },
  {
    id: 'pkg-popular',
    name: 'Binge Paketi',
    paidCoins: 500,
    bonusCoins: 125,
    bonusPercent: 25,
    priceTry: 149.9,
    popular: true,
    tag: 'En Popüler',
  },
  {
    id: 'pkg-cinema',
    name: 'Sinema Paketi',
    paidCoins: 1200,
    bonusCoins: 420,
    bonusPercent: 35,
    priceTry: 329.9,
  },
  {
    id: 'pkg-mega',
    name: 'Sezon Paketi',
    paidCoins: 2500,
    bonusCoins: 1250,
    bonusPercent: 50,
    priceTry: 649.9,
    tag: 'En İyi Değer',
  },
]

export const VIP_PLANS: VipPlan[] = [
  {
    id: 'vip-monthly',
    name: 'DiziReels VIP Aylık',
    period: 'monthly',
    priceTry: 189.9,
    monthlyEquivalentTry: 189.9,
    features: [
      'Tüm kilitli ve VIP bölümlere sınırsız erişim',
      'Reklamsız 1080p Full HD sinematik akış',
      'Yeni Original dizilere 48 saat erken erişim',
      'Her ay 100 Bonus Coin hediye',
      'İstediğin zaman tek tıkla iptal',
    ],
  },
  {
    id: 'vip-yearly',
    name: 'DiziReels VIP Yıllık',
    period: 'yearly',
    priceTry: 1499.9,
    monthlyEquivalentTry: 124.99,
    savingsPercent: 34,
    highlight: true,
    features: [
      'Aylık VIP’nin tüm avantajları dahil',
      'Yıllık %34 tasarruf (Aylık ₺124,99)',
      'Her ay 200 Bonus Coin hediye (Yılda 2.400 Coin)',
      'AI Özel serilere sınırsız öncelikli erişim',
      'Aynı anda 3 cihazda kesintisiz izleme',
    ],
  },
]

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'tx-105',
    date: '19 Ara 2026, 13:40',
    type: 'Bölüm Açma',
    coinBucket: 'Bonus',
    amount: -15,
    description: 'Boğazın Varisi — 6. Bölüm',
  },
  {
    id: 'tx-104',
    date: '18 Ara 2026, 22:15',
    type: 'Bölüm Açma',
    coinBucket: 'Paid',
    amount: -15,
    description: 'Altın Kafesin Anahtarı — 6. Bölüm',
  },
  {
    id: 'tx-103',
    date: '17 Ara 2026, 19:02',
    type: 'Bonus',
    coinBucket: 'Bonus',
    amount: 70,
    description: 'Binge Paketi Bonus Coin Hediyesi',
  },
  {
    id: 'tx-102',
    date: '17 Ara 2026, 19:02',
    type: 'Yükleme',
    coinBucket: 'Paid',
    amount: 250,
    description: 'Web Mağaza — 250 Ücretli Coin',
  },
  {
    id: 'tx-101',
    date: '12 Ara 2026, 11:20',
    type: 'Bonus',
    coinBucket: 'Bonus',
    amount: 30,
    description: 'Hoş Geldin Bonus Coin',
  },
]

export const INITIAL_DEVICES: DeviceSession[] = [
  {
    id: 'dev-1',
    device: 'Windows Masaüstü — Chrome 131',
    browser: 'Web (1440px)',
    location: 'İstanbul, TR',
    lastActive: 'Şu an aktif',
    current: true,
  },
  {
    id: 'dev-2',
    device: 'iPhone 16 Pro — DiziReels iOS',
    browser: 'iOS 19.1',
    location: 'İstanbul, TR',
    lastActive: '2 saat önce',
    current: false,
  },
  {
    id: 'dev-3',
    device: 'MacBook Pro — Safari',
    browser: 'macOS Sequoia',
    location: 'Ankara, TR',
    lastActive: '4 gün önce',
    current: false,
  },
]
