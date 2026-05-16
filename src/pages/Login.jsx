import { useState } from 'react'

const DEMO_USERS = [
  { email: 'user@shoesstore.id', password: 'password123', name: 'Dimas Prastyo' },
  { email: 'demo@shoes.id',      password: 'demo123',     name: 'Demo User' },
]

export default function Login({ onLogin }) {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [tab,      setTab]      = useState('login') // login | register

  const handleLogin = (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    setTimeout(() => {
      const found = DEMO_USERS.find(u => u.email === email && u.password === password)
      if (found) {
        onLogin({ name: found.name, email: found.email })
      } else {
        setError('Email atau password salah. Coba: user@shoesstore.id / password123')
      }
      setLoading(false)
    }, 800)
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    setTimeout(() => {
      onLogin({ name: email.split('@')[0], email })
    }, 800)
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--cream)' }}>
      {/* Left panel - visual */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center relative overflow-hidden"
        style={{ background: 'var(--charcoal)' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(184,145,58,0.4) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }} />

        <div className="relative z-10 text-center px-12">
          <div className="text-8xl mb-8 animate-float">👟</div>
          <h1 className="font-serif text-4xl font-bold text-white mb-4">Shoes Store</h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xs mx-auto">
            Temukan koleksi sepatu berkualitas tinggi untuk setiap kesempatan
          </p>

          <div className="grid grid-cols-3 gap-4 mt-12">
            {[['500+', 'Produk'], ['10K+', 'Pelanggan'], ['4.9★', 'Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="font-serif text-2xl font-bold mb-1" style={{ color: 'var(--gold-light)' }}>{val}</div>
                <div className="text-xs text-white/40">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Logo mobile */}
          <div className="lg:hidden text-center mb-8">
            <span className="text-5xl">👟</span>
            <h1 className="font-serif text-2xl font-bold text-[var(--charcoal)] mt-2">Shoes Store</h1>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-[var(--border)]">
            {/* Tabs */}
            <div className="flex gap-1 bg-[var(--cream)] rounded-xl p-1 mb-8">
              {['login', 'register'].map(t => (
                <button key={t} onClick={() => { setTab(t); setError('') }}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    background: tab === t ? '#fff' : 'transparent',
                    color: tab === t ? 'var(--charcoal)' : 'var(--muted)',
                    boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  }}>
                  {t === 'login' ? '🔑 Masuk' : '✨ Daftar'}
                </button>
              ))}
            </div>

            <h2 className="font-serif text-2xl font-bold text-[var(--charcoal)] mb-1">
              {tab === 'login' ? 'Selamat Datang!' : 'Buat Akun Baru'}
            </h2>
            <p className="text-sm text-[var(--muted)] mb-6">
              {tab === 'login' ? 'Masuk untuk mulai belanja' : 'Daftar gratis & dapatkan penawaran eksklusif'}
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-xl text-sm border" style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#991b1b' }}>
                {error}
              </div>
            )}

            <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="space-y-4">
              {tab === 'register' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-1.5">Nama Lengkap</label>
                  <input type="text" required placeholder="Nama kamu"
                    className="form-control-custom" />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-1.5">Email</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder={tab === 'login' ? 'user@shoesstore.id' : 'email@kamu.com'}
                  className="form-control-custom" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} required value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder={tab === 'login' ? 'password123' : 'Buat password'}
                    className="form-control-custom pr-10" />
                  <button type="button" onClick={() => setShowPass(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--charcoal)] text-sm transition-colors">
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="btn-charcoal w-full py-3.5 rounded-xl font-bold text-base mt-2"
                style={{ opacity: loading ? 0.7 : 1 }}>
                {loading ? '⏳ Memproses...' : tab === 'login' ? '🔑 Masuk' : '✨ Daftar Sekarang'}
              </button>
            </form>

            {tab === 'login' && (
              <div className="mt-5 p-3 rounded-xl text-xs border" style={{ background: 'var(--cream)', borderColor: 'var(--border)', color: 'var(--muted)' }}>
                <strong>Demo:</strong> user@shoesstore.id / password123
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
