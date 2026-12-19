import React, { useMemo, useState } from 'react'
import {
  Search,
  ChevronDown,
  Coins,
  Crown,
  Shield,
  Wrench,
  Send,
  CheckCircle2,
  LifeBuoy,
} from 'lucide-react'
import { useApp } from '../../../shared/context/AppContext'

type FaqCategory = 'Coin & Ödeme' | 'VIP Abonelik' | 'Hesap & KVKK' | 'Teknik Sorunlar'

interface FaqItem {
  id: string
  category: FaqCategory
  q: string
  a: string
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'f1',
    category: 'Coin & Ödeme',
    q: 'Ücretli Coin (Paid) ile Bonus Coin arasındaki fark nedir?',
    a: 'Ücretli Coin satın aldığınız paketlerden tanımlanır ve süresi dolmaz. Bonus Coin ise paket hediyeleri veya VIP avantajlarıyla verilir. Bölüm kilidi açarken sistem öncelikle Bonus Coin bakiyenizi kullanır.',
  },
  {
    id: 'f2',
    category: 'Coin & Ödeme',
    q: 'Açtığım bir bölümü daha sonra tekrar izleyebilir miyim?',
    a: 'Evet. Coin ile kilidini açtığınız tüm bölümler hesabınıza kalıcı olarak tanımlanır ve dilediğiniz cihazdan sınırsız kez tekrar izleyebilirsiniz.',
  },
  {
    id: 'f3',
    category: 'Coin & Ödeme',
    q: 'Ödeme makbuzlarıma ve faturalarıma nereden ulaşabilirim?',
    a: 'Profil sayfanızdaki "Faturalar & Abonelik" sekmesinden tüm geçmiş işlemlerinizi görüntüleyebilir ve PDF makbuzlarınızı indirebilirsiniz.',
  },
  {
    id: 'f4',
    category: 'VIP Abonelik',
    q: 'VIP üyeliğimi istediğim zaman iptal edebilir miyim?',
    a: 'Evet. Profil > Faturalar & Abonelik sekmesinden tek tıkla otomatik yenilemeyi iptal edebilirsiniz. Mevcut dönem sonuna kadar VIP haklarınız devam eder.',
  },
  {
    id: 'f5',
    category: 'VIP Abonelik',
    q: 'VIP üyelik tüm kilitli ve AI Özel bölümleri kapsıyor mu?',
    a: 'Evet, aktif VIP üyeliğiniz süresince DiziReels kataloğundaki tüm Coin ve VIP kilitli bölümlere ek ücret ödemeden, reklamsız 1080p kalitede erişebilirsiniz.',
  },
  {
    id: 'f6',
    category: 'Hesap & KVKK',
    q: 'KVKK kapsamında hesabımı ve verilerimi nasıl silebilirim?',
    a: 'Profil > Hesap Ayarları bölümündeki "Hesabımı Sil (KVKK)" adımı üzerinden 6698 sayılı KVKK uyarınca tüm kişisel verilerinizin kalıcı olarak silinmesini onaylayabilirsiniz.',
  },
  {
    id: 'f7',
    category: 'Hesap & KVKK',
    q: 'Hesabıma bağlı aktif cihaz oturumlarını nasıl yönetebilirim?',
    a: 'Profil > Cihaz & Oturumlar sekmesinden hesabınızın açık olduğu tüm web ve mobil cihazları görebilir, tanımadığınız oturumları tek tıkla sonlandırabilirsiniz.',
  },
  {
    id: 'f8',
    category: 'Teknik Sorunlar',
    q: 'Web oynatıcıda klavye kısayolları nelerdir?',
    a: 'İzleme ekranında Space (Oynat/Duraklat), M (Sessize Al), F (Tam Ekran) ve Esc (Açık paneli kapat) kısayollarını kullanabilirsiniz.',
  },
  {
    id: 'f9',
    category: 'Teknik Sorunlar',
    q: 'Video yüklenirken donma yaşıyorum, ne yapmalıyım?',
    a: 'Tarayıcı önbelleğinizi yenileyin veya oynatıcı ayarlarından oynatma hızını 1x konumuna getirin. Sorun devam ederse aşağıdaki formdan destek ekibimize ulaşabilirsiniz.',
  },
]

const CATEGORIES: { id: FaqCategory; icon: React.ReactNode }[] = [
  { id: 'Coin & Ödeme', icon: <Coins className="w-4 h-4 text-[#F5B841]" /> },
  { id: 'VIP Abonelik', icon: <Crown className="w-4 h-4 text-[#F5B841]" /> },
  { id: 'Hesap & KVKK', icon: <Shield className="w-4 h-4 text-[#10B981]" /> },
  { id: 'Teknik Sorunlar', icon: <Wrench className="w-4 h-4 text-[#8B5CF6]" /> },
]

export const SupportPage: React.FC = () => {
  const { user, showToast } = useApp()
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState<'Tümü' | FaqCategory>('Tümü')
  const [openFaqId, setOpenFaqId] = useState<string | null>('f1')

  // Support form state
  const [topic, setTopic] = useState<FaqCategory>('Coin & Ödeme')
  const [email, setEmail] = useState(user?.email || '')
  const [message, setMessage] = useState('')
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null)
  const [formError, setFormError] = useState('')

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FAQ_DATA.filter((item) => {
      if (selectedCat !== 'Tümü' && item.category !== selectedCat) return false
      if (q && !item.q.toLowerCase().includes(q) && !item.a.toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [search, selectedCat])

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) {
      setFormError('Lütfen size dönüş yapabilmemiz için geçerli bir e-posta adresi girin.')
      return
    }
    if (message.trim().length < 10) {
      setFormError('Lütfen sorununuzu en az 10 karakter ile açıklayın.')
      return
    }
    setFormError('')
    const ticketNo = `DR-SUP-${Math.floor(1000 + Math.random() * 8999)}`
    setSubmittedTicket(ticketNo)
    setMessage('')
    showToast(`Destek talebiniz alındı! Talep No: #${ticketNo}`, 'success')
  }

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header + Live FAQ Search */}
      <section className="p-8 sm:p-10 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF2E54]/12 border border-[#FF2E54]/30 text-xs font-semibold text-[#FF2E54]">
          <LifeBuoy className="w-3.5 h-3.5" />
          DiziReels Yardım Merkezi
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
          Size Nasıl Yardımcı Olabiliriz?
        </h1>
        <p className="text-sm text-[#94A3B8] max-w-xl mx-auto">
          Coin bakiyesi, VIP abonelik, KVKK verileri veya teknik konularla ilgili sıkça sorulan
          soruları anında arayın.
        </p>

        <div className="relative max-w-lg mx-auto pt-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Soru veya anahtar kelime ara... (Örn: Bonus Coin, VIP iptal)"
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] placeholder:text-[#64748B] outline-none transition-colors"
          />
        </div>
      </section>

      {/* Categorized Accordion FAQ */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('Tümü')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              selectedCat === 'Tümü'
                ? 'bg-[#F8FAFC] text-[#08080C] border-[#F8FAFC]'
                : 'bg-[#111118] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]'
            }`}
          >
            Tüm Konular
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCat(c.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                selectedCat === c.id
                  ? 'bg-[#171721] text-[#F8FAFC] border-[rgba(255,255,255,0.2)]'
                  : 'bg-[#111118] text-[#94A3B8] border-[rgba(255,255,255,0.08)] hover:text-[#F8FAFC]'
              }`}
            >
              {c.icon}
              {c.id}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] text-center text-sm text-[#94A3B8]">
              &ldquo;{search}&rdquo; ile eşleşen bir SSS kaydı bulunamadı. Aşağıdaki formdan
              ekibimize doğrudan yazabilirsiniz.
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openFaqId === item.id
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#171721]/60 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#64748B]">
                        {item.category}
                      </span>
                      <div className="font-display font-bold text-sm sm:text-base text-[#F8FAFC]">
                        {item.q}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF2E54]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[#94A3B8] leading-relaxed border-t border-[rgba(255,255,255,0.05)]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* Contact / Support Ticket Form */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        <div className="space-y-3">
          <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
            Destek Talebi Oluştur
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Aradığınız yanıtı bulamadınız mı? Mesajınızı iletin, DiziReels destek ekibi en geç 2
            saat içinde e-posta adresinize dönüş yapsın.
          </p>
          <div className="pt-2 text-xs text-[#64748B] space-y-1">
            <div>E-posta: destek@dizireels.tr</div>
            <div>Çalışma Saatleri: 7/24 Öncelikli Destek</div>
          </div>
        </div>

        <form onSubmit={handleSupportSubmit} className="space-y-4">
          {submittedTicket && (
            <div className="p-4 rounded-xl bg-[#10B981]/12 border border-[#10B981]/35 flex items-center gap-3 text-sm text-[#A7F3D0]">
              <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
              <span>
                Talebiniz başarıyla oluşturuldu. Takip Numaranız:{' '}
                <strong className="font-mono text-white">#{submittedTicket}</strong>
              </span>
            </div>
          )}

          {formError && (
            <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Konu</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value as FaqCategory)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54]"
              >
                <option value="Coin & Ödeme">Coin &amp; Ödeme</option>
                <option value="VIP Abonelik">VIP Abonelik</option>
                <option value="Hesap & KVKK">Hesap &amp; KVKK</option>
                <option value="Teknik Sorunlar">Teknik Sorunlar</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                E-posta Adresiniz
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
                className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Mesajınız</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Yaşadığınız durumu veya talebinizi detaylıca yazın..."
              className="w-full p-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.1)] text-sm text-[#F8FAFC] outline-none focus:border-[#FF2E54] resize-none"
            />
          </div>

          <button
            type="submit"
            className="h-11 px-6 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            Destek Talebi Gönder
          </button>
        </form>
      </section>
    </div>
  )
}
