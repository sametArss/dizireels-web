import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, CheckCircle2, ArrowLeft } from 'lucide-react'
import { MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { BrandLogo } from '../../../shared/components/ui/BrandLogo'

const AuthSplitLayout: React.FC<{
  title: string
  subtitle: string
  children: React.ReactNode
}> = ({ title, subtitle, children }) => {
  const collageDramas = MOCK_DRAMAS.slice(0, 6)

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#08080C]">
      {/* Left Cinematic Poster Collage */}
      <div className="hidden lg:flex relative flex-col justify-between p-12 overflow-hidden bg-[#111118] border-r border-[rgba(255,255,255,0.08)]">
        <div className="grid grid-cols-3 gap-4 opacity-35 -rotate-6 scale-110 pointer-events-none select-none">
          {collageDramas.map((d) => (
            <div key={d.id} className="aspect-[9/16] rounded-xl overflow-hidden bg-[#171721]">
              <img src={d.posterUrl} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/70 to-[#08080C]/40" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center">
            <BrandLogo size="lg" />
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-3">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-[#FF2E54]/15 text-[#FF2E54] border border-[#FF2E54]/30">
            Türkiye’nin Dikey Sinema Platformu
          </span>
          <h2 className="font-display font-extrabold text-3xl text-[#F8FAFC] leading-tight">
            Her Bölümde Yeni Bir Dönüm Noktası.
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            1-2 dakikalık yüksek tempolu sinematik kısa diziler, reklamsız web tiyatro modu ve
            senkronize izleme geçmişiyle her an yanında.
          </p>
        </div>
      </div>

      {/* Right Auth Form Column */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Ana Sayfaya Dön
            </Link>
            <Link to="/" className="lg:hidden inline-flex items-center">
              <BrandLogo size="sm" />
            </Link>
          </div>

          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F8FAFC]">
              {title}
            </h1>
            <p className="text-sm text-[#94A3B8] mt-1.5">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}

const SocialAuthButtons: React.FC<{ onSocialClick: (provider: string) => void }> = ({
  onSocialClick,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <button
      type="button"
      onClick={() => onSocialClick('Google')}
      className="h-11 px-4 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.1)] text-sm font-medium text-[#F8FAFC] inline-flex items-center justify-center gap-2.5 transition-colors"
    >
      <svg className="w-4 h-4" viewBox="0 0 24 24">
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
      </svg>
      Google ile Devam Et
    </button>

    <button
      type="button"
      onClick={() => onSocialClick('Apple')}
      className="h-11 px-4 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.1)] text-sm font-medium text-[#F8FAFC] inline-flex items-center justify-center gap-2.5 transition-colors"
    >
      <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
      Apple ile Devam Et
    </button>
  </div>
)

export const LoginPage: React.FC = () => {
  const { setRole, showToast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@') || password.length < 6) {
      setError('Lütfen geçerli bir e-posta ve en az 6 karakterli şifre girin.')
      return
    }
    setError('')
    setRole('member')
    showToast('DiziReels hesabınıza giriş yapıldı.', 'success')
    navigate('/')
  }

  const handleSocial = (provider: string) => {
    setRole('member')
    showToast(`${provider} ile demo girişi tamamlandı.`, 'success')
    navigate('/')
  }

  return (
    <AuthSplitLayout
      title="Tekrar Hoş Geldin"
      subtitle="Kaldığın bölümden devam etmek için hesabına giriş yap."
    >
      <SocialAuthButtons onSocialClick={handleSocial} />

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
        <span className="px-3 text-xs text-[#64748B]">veya e-posta ile</span>
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">E-posta Adresi</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-[#94A3B8]">Şifre</label>
            <Link
              to="/sifre-sifirla"
              className="text-xs font-medium text-[#FF2E54] hover:underline"
            >
              Şifremi Unuttum
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
        >
          Giriş Yap
        </button>
      </form>

      <p className="text-center text-xs text-[#94A3B8]">
        Henüz hesabın yok mu?{' '}
        <Link to="/kayit" className="text-[#F8FAFC] font-semibold hover:text-[#FF2E54]">
          Hemen Kayıt Ol
        </Link>
      </p>
    </AuthSplitLayout>
  )
}

export const RegisterPage: React.FC = () => {
  const { setRole, showToast } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) {
      setError('Lütfen adınızı ve soyadınızı girin.')
      return
    }
    if (!email.includes('@')) {
      setError('Lütfen geçerli bir e-posta adresi girin.')
      return
    }
    if (password.length < 6) {
      setError('Şifreniz en az 6 karakter olmalıdır.')
      return
    }
    if (!accepted) {
      setError('Devam etmek için KVKK Aydınlatma Metni ve Kullanım Koşullarını onaylamalısınız.')
      return
    }
    setError('')
    setRole('member')
    showToast('Hesabınız oluşturuldu! Hoş geldiniz.', 'success')
    navigate('/')
  }

  return (
    <AuthSplitLayout
      title="DiziReels Hesabı Oluştur"
      subtitle="Ücretsiz kayıt ol, ilk 5 bölümü hemen izlemeye başla."
    >
      <SocialAuthButtons
        onSocialClick={(p) => {
          setRole('member')
          showToast(`${p} ile kayıt tamamlandı.`, 'success')
          navigate('/')
        }}
      />

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
        <span className="px-3 text-xs text-[#64748B]">veya e-posta ile kayıt ol</span>
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Ad Soyad</label>
          <div className="relative">
            <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız Soyadınız"
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">E-posta Adresi</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Şifre</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs text-[#94A3B8] cursor-pointer leading-relaxed">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-0.5 accent-[#FF2E54]"
          />
          <span>
            <Link to="/yasal/kvkk" className="text-[#F8FAFC] underline hover:text-[#FF2E54]">
              KVKK Aydınlatma Metni
            </Link>
            ’ni ve{' '}
            <Link to="/yasal/kosullar" className="text-[#F8FAFC] underline hover:text-[#FF2E54]">
              Kullanım Koşulları
            </Link>
            ’nı okudum, kabul ediyorum.
          </span>
        </label>

        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
        >
          Kayıt Ol
        </button>
      </form>

      <p className="text-center text-xs text-[#94A3B8]">
        Zaten hesabın var mı?{' '}
        <Link to="/giris" className="text-[#F8FAFC] font-semibold hover:text-[#FF2E54]">
          Giriş Yap
        </Link>
      </p>
    </AuthSplitLayout>
  )
}

export const ResetPasswordPage: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPass, setNewPass] = useState('')
  const [error, setError] = useState('')

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('Lütfen kayıtlı e-posta adresinizi girin.')
      return
    }
    setError('')
    setStep(2)
  }

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.trim().length < 4 || newPass.length < 6) {
      setError('Lütfen 6 haneli doğrulama kodunu ve en az 6 karakterli yeni şifrenizi girin.')
      return
    }
    setError('')
    setStep(3)
  }

  return (
    <AuthSplitLayout
      title={
        step === 1
          ? 'Şifre Sıfırlama'
          : step === 2
          ? 'E-posta Doğrulama'
          : 'Şifreniz Güncellendi'
      }
      subtitle={
        step === 1
          ? 'Hesabına bağlı e-posta adresini gir, doğrulama kodu gönderelim.'
          : step === 2
          ? `${email} adresine gönderilen doğrulama kodunu ve yeni şifreni gir.`
          : 'Yeni şifrenle DiziReels hesabına güvenle giriş yapabilirsin.'
      }
    >
      {step === 1 && (
        <form onSubmit={handleStep1} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
              E-posta Adresi
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full h-11 px-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
          >
            Doğrulama Kodu Gönder
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleStep2} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-xs text-[#FCA5A5]">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">
              6 Haneli Doğrulama Kodu (Demo: 123456)
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              className="w-full h-11 px-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] tracking-widest tabular-nums outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Yeni Şifre</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="En az 6 karakter"
              className="w-full h-11 px-3.5 rounded-xl bg-[#111118] border border-[rgba(255,255,255,0.1)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
          >
            Şifreyi Güncelle
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="p-6 rounded-2xl bg-[#111118] border border-[#10B981]/35 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#10B981]/15 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
          </div>
          <p className="text-sm text-[#94A3B8]">
            Şifre sıfırlama işlemi başarıyla tamamlandı.
          </p>
          <Link
            to="/giris"
            className="inline-flex items-center justify-center w-full h-11 rounded-xl bg-[#FF2E54] hover:bg-[#E11D48] text-white text-sm font-semibold transition-colors"
          >
            Giriş Sayfasına Git
          </Link>
        </div>
      )}
    </AuthSplitLayout>
  )
}
