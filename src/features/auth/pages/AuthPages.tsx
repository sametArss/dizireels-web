import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Mail,
  Lock,
  User,
  CheckCircle2,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
  Gift,
  Play,
  ShieldCheck,
} from 'lucide-react'
import { MOCK_DRAMAS } from '../../catalog/data/mockDramas'
import { useApp } from '../../../shared/context/AppContext'
import { BrandLogo } from '../../../shared/components/ui/BrandLogo'

interface AuthSplitLayoutProps {
  mode: 'login' | 'register' | 'reset'
  title: string
  subtitle: string
  children: React.ReactNode
}

const AuthSplitLayout: React.FC<AuthSplitLayoutProps> = ({
  mode,
  title,
  subtitle,
  children,
}) => {
  const col1 = [...MOCK_DRAMAS.slice(0, 5), ...MOCK_DRAMAS.slice(0, 5)]
  const col2 = [...MOCK_DRAMAS.slice(5, 10), ...MOCK_DRAMAS.slice(5, 10)]

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] bg-[#08080C] relative overflow-hidden">
      {/* LEFT SHOWCASE: Live Dual-Column Vertical Poster Marquee (Desktop lg+) */}
      <div className="hidden lg:flex relative flex-col justify-between p-10 xl:p-12 overflow-hidden bg-[#0A0A10] border-r border-[rgba(255,255,255,0.08)]">
        {/* Ambient Vibrant Glow */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FF2E54]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#8B5CF6]/20 blur-3xl pointer-events-none" />

        {/* Dual Infinite Scrolling 9:16 Poster Columns */}
        <div className="absolute inset-0 grid grid-cols-2 gap-4 px-8 opacity-55 pointer-events-none select-none">
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 animate-marquee-up">
              {col1.map((d, i) => (
                <div
                  key={`c1-${d.id}-${i}`}
                  className="aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-[#171721]"
                >
                  <img src={d.posterUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 animate-marquee-down">
              {col2.map((d, i) => (
                <div
                  key={`c2-${d.id}-${i}`}
                  className="aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-[#171721]"
                >
                  <img src={d.posterUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cinematic Gradient Masks */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080C]/90 via-[#08080C]/35 to-[#08080C]/95 pointer-events-none" />

        {/* Top Brand Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center">
            <BrandLogo size="lg" />
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111118]/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-[#F8FAFC]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            1080p Dikey Sinema
          </span>
        </div>

        {/* Bottom Editorial Copy & Highlight Pills */}
        <div className="relative z-10 max-w-lg space-y-5">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FF2E54]/20 text-[#FF5C7A] border border-[#FF2E54]/40 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Türkiye’nin Yeni Nesil Kısa Dizi Platformu
            </span>
            <h2 className="font-display font-extrabold text-3xl xl:text-4xl text-[#F8FAFC] leading-[1.12]">
              Her Bölümde Yeni Bir Dönüm Noktası.
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              1-2 dakikalık yüksek tempolu orijinal diziler, reklamsız tiyatro modu ve tüm
              cihazlarında senkronize izleme geçmişi tek hesapta.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111118]/85 backdrop-blur-md border border-white/10 text-xs font-medium text-[#F8FAFC]">
              <Play className="w-3.5 h-3.5 text-[#FF2E54] fill-[#FF2E54]" />
              İlk 5 Bölüm Ücretsiz
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111118]/85 backdrop-blur-md border border-[#F5B841]/30 text-xs font-semibold text-[#F5B841]">
              <Gift className="w-3.5 h-3.5" />
              Kayıtta +30 Bonus Coin
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111118]/85 backdrop-blur-md border border-white/10 text-xs font-medium text-[#F8FAFC]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              KVKK Uyumlu
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Glassmorphic Auth Card (Mobile + Desktop) */}
      <div className="relative flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14 vibrant-spotlight">
        {/* Subtle Mobile Backdrop Glow */}
        <div className="lg:hidden absolute top-0 inset-x-0 h-56 bg-gradient-to-b from-[#FF2E54]/15 via-[#8B5CF6]/10 to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-[440px] mx-auto space-y-5"
        >
          {/* Top Navigation Strip */}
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

          {/* Glass Auth Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111118]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] space-y-6">
            {/* Segmented Switcher for Login / Register */}
            {mode !== 'reset' && (
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.08)]">
                <Link
                  to="/giris"
                  className={`h-10 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center transition-all ${
                    mode === 'login'
                      ? 'bg-[#FF2E54] text-white shadow-md'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Giriş Yap
                </Link>
                <Link
                  to="/kayit"
                  className={`h-10 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center transition-all ${
                    mode === 'register'
                      ? 'bg-[#FF2E54] text-white shadow-md'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Kayıt Ol
                </Link>
              </div>
            )}

            <div>
              <h1 className="font-display font-extrabold text-2xl text-[#F8FAFC]">{title}</h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">{subtitle}</p>
            </div>

            {children}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const SocialAuthButtons: React.FC<{ onSocialClick: (provider: string) => void }> = ({
  onSocialClick,
}) => (
  <div className="grid grid-cols-2 gap-3">
    <button
      type="button"
      onClick={() => onSocialClick('Google')}
      className="h-11 px-3 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.12)] text-xs sm:text-sm font-medium text-[#F8FAFC] inline-flex items-center justify-center gap-2 transition-colors"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
      Google
    </button>

    <button
      type="button"
      onClick={() => onSocialClick('Apple')}
      className="h-11 px-3 rounded-xl bg-[#171721] hover:bg-[#1F1F2E] border border-[rgba(255,255,255,0.12)] text-xs sm:text-sm font-medium text-[#F8FAFC] inline-flex items-center justify-center gap-2 transition-colors"
    >
      <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
      Apple
    </button>
  </div>
)

export const LoginPage: React.FC = () => {
  const { setRole, showToast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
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
    showToast(`${provider} hesabınızla giriş yapıldı.`, 'success')
    navigate('/')
  }

  return (
    <AuthSplitLayout
      mode="login"
      title="Tekrar Hoş Geldin"
      subtitle="Kaldığın bölümden devam etmek için hesabına giriş yap."
    >
      <SocialAuthButtons onSocialClick={handleSocial} />

      <div className="relative flex items-center">
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
        <span className="px-3 text-[11px] uppercase tracking-wider text-[#64748B]">
          veya e-posta ile
        </span>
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
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none transition-colors"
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
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#64748B] hover:text-[#F8FAFC]"
              aria-label={showPass ? 'Şifreyi gizle' : 'Şifreyi göster'}
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF2E54] to-[#E11D48] hover:brightness-110 text-white text-sm font-semibold transition-all shadow-[0_8px_24px_-6px_rgba(255,46,84,0.5)]"
        >
          Giriş Yap
        </button>
      </form>
    </AuthSplitLayout>
  )
}

export const RegisterPage: React.FC = () => {
  const { setRole, showToast } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')

  const passStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 10 || !/\d/.test(password)
      ? 2
      : 3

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
    showToast('Hesabınız oluşturuldu! +30 Bonus Coin hediye edildi.', 'success')
    navigate('/')
  }

  return (
    <AuthSplitLayout
      mode="register"
      title="Ücretsiz Hesap Oluştur"
      subtitle="Hemen katıl, ilk 5 bölümü ücretsiz izle ve +30 Bonus Coin kazan."
    >
      {/* Welcome Bonus Pill */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F5B841]/10 border border-[#F5B841]/30 text-xs text-[#FCD34D]">
        <Gift className="w-4 h-4 shrink-0 text-[#F5B841]" />
        <span>
          Yeni üyelere özel <strong className="text-white">+30 Bonus Coin</strong> anında cüzdanda!
        </span>
      </div>

      <SocialAuthButtons
        onSocialClick={(p) => {
          setRole('member')
          showToast(`${p} ile kayıt tamamlandı.`, 'success')
          navigate('/')
        }}
      />

      <div className="relative flex items-center">
        <div className="flex-grow border-t border-[rgba(255,255,255,0.08)]" />
        <span className="px-3 text-[11px] uppercase tracking-wider text-[#64748B]">
          veya e-posta ile
        </span>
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
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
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
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Şifre</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
              className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#64748B] hover:text-[#F8FAFC]"
              aria-label={showPass ? 'Şifreyi gizle' : 'Şifreyi göster'}
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Live Password Strength Meter */}
          {password.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 grid grid-cols-3 gap-1">
                {[1, 2, 3].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-1 rounded-full transition-colors ${
                      passStrength >= lvl
                        ? passStrength === 1
                          ? 'bg-[#EF4444]'
                          : passStrength === 2
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#10B981]'
                        : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-[#94A3B8]">
                {passStrength === 1 ? 'Zayıf' : passStrength === 2 ? 'Orta' : 'Güçlü'}
              </span>
            </div>
          )}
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
          className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF2E54] to-[#E11D48] hover:brightness-110 text-white text-sm font-semibold transition-all shadow-[0_8px_24px_-6px_rgba(255,46,84,0.5)]"
        >
          Hesabı Oluştur
        </button>
      </form>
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
      mode="reset"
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
              className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF2E54] to-[#E11D48] hover:brightness-110 text-white text-sm font-semibold transition-all"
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
              6 Haneli Doğrulama Kodu
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] tracking-widest tabular-nums outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Yeni Şifre</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="En az 6 karakter"
              className="w-full h-11 px-3.5 rounded-xl bg-[#08080C] border border-[rgba(255,255,255,0.12)] focus:border-[#FF2E54] text-sm text-[#F8FAFC] outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF2E54] to-[#E11D48] hover:brightness-110 text-white text-sm font-semibold transition-all"
          >
            Şifreyi Güncelle
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="p-5 rounded-xl bg-[#08080C] border border-[#10B981]/35 text-center space-y-4">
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
