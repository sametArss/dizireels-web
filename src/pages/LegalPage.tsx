import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, FileText } from 'lucide-react'

interface LegalPageProps {
  doc: 'kvkk' | 'kosullar'
}

export const LegalPage: React.FC<LegalPageProps> = ({ doc }) => {
  const isKvkk = doc === 'kvkk'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Switch Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[rgba(255,255,255,0.08)] pb-4">
        <Link
          to="/yasal/kvkk"
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            isKvkk
              ? 'bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]'
              : 'text-[#94A3B8] hover:text-[#F8FAFC]'
          }`}
        >
          <Shield className="w-4 h-4 text-[#FF2E54]" />
          KVKK Aydınlatma Metni
        </Link>
        <Link
          to="/yasal/kosullar"
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            !isKvkk
              ? 'bg-[#171721] text-[#F8FAFC] border border-[rgba(255,255,255,0.14)]'
              : 'text-[#94A3B8] hover:text-[#F8FAFC]'
          }`}
        >
          <FileText className="w-4 h-4 text-[#FF2E54]" />
          Kullanım Koşulları &amp; Gizlilik
        </Link>
      </div>

      {isKvkk ? (
        <article className="space-y-6 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <span className="text-xs text-[#64748B]">Son Güncelleme: 19 Aralık 2026</span>
            <h1 className="font-display font-extrabold text-3xl text-[#F8FAFC] mt-1">
              6698 Sayılı KVKK Aydınlatma Metni
            </h1>
          </div>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              1. Veri Sorumlusu
            </h2>
            <p>
              DiziReels Medya A.Ş. (“DiziReels”) olarak, 6698 sayılı Kişisel Verilerin Korunması
              Kanunu (“KVKK”) kapsamında kullanıcılarımızın kişisel verilerinin güvenliğine önem
              veriyor; verilerinizi yalnızca açık, meşru ve şeffaf amaçlarla işliyoruz.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              2. İşlenen Kişisel Veriler ve Amaçları
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Kimlik ve iletişim bilgileri (ad-soyad, e-posta): Üyelik oluşturma ve kimlik doğrulama.</li>
              <li>İzleme geçmişi ve tercihler: Kaldığınız yerden devam etme ve içerik önerileri sunma.</li>
              <li>İşlem güvenliği ve cihaz oturum verileri: Hesap güvenliği ve yetkisiz erişim önleme.</li>
              <li>Coin ve VIP abonelik işlem kayıtları: Yasal faturalandırma ve bakiye takibi.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              3. KVKK Madde 11 Kapsamındaki Haklarınız
            </h2>
            <p>
              Hesap Ayarları panelinden kişisel verilerinizin silinmesini talep edebilir veya{' '}
              <span className="text-[#F8FAFC]">kvkk@dizireels.tr</span> adresine başvurarak bilgi
              alma, düzeltme ve imha haklarınızı kullanabilirsiniz.
            </p>
          </section>
        </article>
      ) : (
        <article className="space-y-6 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <span className="text-xs text-[#64748B]">Son Güncelleme: 19 Aralık 2026</span>
            <h1 className="font-display font-extrabold text-3xl text-[#F8FAFC] mt-1">
              Kullanım Koşulları &amp; Gizlilik Politikası
            </h1>
          </div>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              1. Hizmet Kapsamı ve İçerik Türleri
            </h2>
            <p>
              DiziReels, kısa bölümlü dikey dizileri web ve mobil platformlarda sunan ticari bir
              dijital yayın hizmetidir. Platformda yer alan yapay zeka destekli yapımlar şeffaflık
              ilkesi gereği açıkça <strong className="text-[#C4B5FD]">AI Üretimi</strong> rozeti
              ile etiketlenir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              2. Coin Bakiyesi ve VIP Abonelik
            </h2>
            <p>
              Kullanıcı hesaplarında Ücretli Coin (Paid) ve promosyon kaynaklı Bonus Coin bakiyeleri
              ayrı izlenir. Bölüm kilitlerini açarken sistem öncelikle Bonus Coin bakiyesini
              kullanır. VIP abonelikler dönem sonuna kadar geçerli olup tek tıkla iptal edilebilir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-lg text-[#F8FAFC]">
              3. Fikri Mülkiyet ve Bölge Kısıtları
            </h2>
            <p>
              DiziReels’te yayınlanan tüm diziler, görseller ve altyazılar telif hakları ile
              korunmaktadır. Bazı lisanslı içerikler yalnızca Türkiye Cumhuriyeti sınırları içinde
              erişime açıktır.
            </p>
          </section>
        </article>
      )}
    </div>
  )
}
