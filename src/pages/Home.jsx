import { useState, useEffect, useCallback, useRef } from 'react'
import ProductCard from '../components/ProductCard'
import { products, heroSlides } from '../data/products'

const STATS = [
  { value: '500+', label: 'Produk Tersedia' },
  { value: '10K+', label: 'Pelanggan Puas'  },
  { value: '4.9★', label: 'Rating Toko'     },
]

const FEATURES = [
  { icon: '🚚', title: 'Gratis Ongkir',  desc: 'Pembelian di atas Rp 300.000 ke seluruh Indonesia' },
  { icon: '🛡️', title: 'Garansi Resmi',  desc: 'Semua produk 100% original bergaransi resmi' },
  { icon: '↩️', title: 'Retur 30 Hari',  desc: 'Kembalikan produk mudah & tanpa pertanyaan' },
  { icon: '💳', title: 'Cicilan 0%',      desc: 'Tersedia cicilan 0% hingga 24 bulan' },
]

// ── HERO CAROUSEL ───────────────────────────────────────────────
function HeroCarousel() {
  const [idx,  setIdx]  = useState(0)
  const [fade, setFade] = useState(true)
  const timerRef = useRef(null)

  const goTo = useCallback((next) => {
    setFade(false)
    setTimeout(() => { setIdx(next); setFade(true) }, 250)
  }, [])

  const prev = () => goTo((idx - 1 + heroSlides.length) % heroSlides.length)
  const next = () => goTo((idx + 1) % heroSlides.length)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setFade(false)
      setTimeout(() => { setIdx(i => (i + 1) % heroSlides.length); setFade(true) }, 250)
    }, 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  const slide = heroSlides[idx]

  return (
    <div style={{ position: 'relative', background: 'var(--charcoal)', overflow: 'hidden', height: 440 }}>
      {/* Image */}
      <img src={slide.img} alt={slide.title}
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
          filter: 'brightness(0.4)',
          opacity: fade ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }} />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
      }} />

      {/* Caption */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '40px 48px',
        opacity: fade ? 1 : 0,
        transform: fade ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.35s ease',
      }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 700, marginBottom: 6 }}>
          {slide.title}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>{slide.desc}</p>
      </div>

      {/* Arrows */}
      {[
        { label: '‹', onClick: prev, side: { left: 16 } },
        { label: '›', onClick: next, side: { right: 16 } },
      ].map(({ label, onClick, side }) => (
        <button key={label} onClick={onClick}
          style={{
            position: 'absolute', top: '50%', transform: 'translateY(-50%)', ...side,
            width: 42, height: 42, borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)', border: 'none',
            color: '#fff', fontSize: '1.5rem', cursor: 'pointer',
            backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.35)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}>
          {label}
        </button>
      ))}

      {/* Indicators */}
      <div style={{ position: 'absolute', bottom: 16, right: 20, display: 'flex', gap: 8 }}>
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            style={{
              height: 8, width: i === idx ? 24 : 8, borderRadius: 4,
              background: i === idx ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
              border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0,
            }} />
        ))}
      </div>
    </div>
  )
}

// ── SCROLL TO TOP BUTTON ─────────────────────────────────────────
function ScrollTopBtn() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 250)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 50,
        width: 44, height: 44, borderRadius: '50%',
        background: 'var(--charcoal)', color: '#fff', border: 'none',
        cursor: 'pointer', fontSize: '1.1rem', fontWeight: 700,
        boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 0.2s, transform 0.2s',
        animation: 'scaleIn 0.2s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'scale(1.1)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'var(--charcoal)'; e.currentTarget.style.transform = 'scale(1)' }}>
      ↑
    </button>
  )
}

// ── HOME PAGE ────────────────────────────────────────────────────
export default function Home({ navigate, onBuy, isLoggedIn }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const productsRef = useRef(null)

  const sneakers = products.filter(p => p.category === 'sneakers')
  const formal   = products.filter(p => p.category === 'formal')

  const showSneakers = activeFilter === 'all' || activeFilter === 'sneakers'
  const showFormal   = activeFilter === 'all' || activeFilter === 'formal'

  const handleFilter = (id) => {
    setActiveFilter(id)
    setTimeout(() => productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  return (
    <div style={{ background: 'var(--cream)' }}>
      <HeroCarousel />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>

        {/* ── WELCOME BANNER ── */}
        <div style={{
          position: 'relative', background: '#fff', borderRadius: 20,
          border: '1px solid var(--border)', padding: '48px 40px', textAlign: 'center',
          margin: '40px 0 24px', overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
        }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(184,145,58,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: 'var(--charcoal)', marginBottom: 12, fontWeight: 700 }}>
            Selamat Datang di Shoes Store
          </h1>
          <p style={{ color: 'var(--muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7, fontSize: '0.97rem' }}>
            Temukan koleksi sepatu berkualitas tinggi — dari sneakers kasual hingga formal elegan. Kenyamanan di setiap langkah Anda.
          </p>

          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
            {[
              { id: 'all',      icon: '🛍️', label: 'Semua Produk' },
              { id: 'sneakers', icon: '👟',  label: 'Sneakers'     },
              { id: 'formal',   icon: '👞',  label: 'Formal'       },
            ].map(f => (
              <button key={f.id} onClick={() => handleFilter(f.id)}
                className={`filter-tab ${activeFilter === f.id ? 'active' : ''}`}>
                {f.icon} {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── STATS ── */}
        <div style={{
          background: 'var(--charcoal)', borderRadius: 16,
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          marginBottom: 48,
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '28px 16px',
              borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
            }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 700, color: 'var(--gold-light)', display: 'block', marginBottom: 4 }}>{s.value}</span>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── PRODUCTS ── */}
        <div ref={productsRef}>
          {/* Sneakers section */}
          {showSneakers && (
            <section style={{ marginBottom: 48 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 4 }}>
                <div>
                  <p className="section-label">Koleksi Terpopuler</p>
                  <h2 id="sneakers" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', color: 'var(--charcoal)', margin: 0 }}>Sneakers</h2>
                  <div className="gold-divider" />
                  <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: '0 0 20px' }}>Pilihan terbaik untuk gaya kasual sehari-hari</p>
                </div>
                <button onClick={() => navigate('katalog')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: 'var(--gold)', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap', marginBottom: 40 }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--charcoal)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--gold)'}>
                  Lihat Semua →
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
                {sneakers.map((p, i) => (
                  <div key={p.id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProductCard product={p} onBuy={onBuy} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Formal section */}
          {showFormal && (
            <section style={{ marginBottom: 48 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 4 }}>
                <div>
                  <p className="section-label">Koleksi Eksklusif</p>
                  <h2 id="formal" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', color: 'var(--charcoal)', margin: 0 }}>Sepatu Formal</h2>
                  <div className="gold-divider" />
                  <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: '0 0 20px' }}>Tampil percaya diri di setiap kesempatan profesional</p>
                </div>
                <button onClick={() => navigate('katalog')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: 'var(--gold)', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap', marginBottom: 40 }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--charcoal)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--gold)'}>
                  Lihat Semua →
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
                {formal.map((p, i) => (
                  <div key={p.id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProductCard product={p} onBuy={onBuy} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── FEATURES ── */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', color: 'var(--charcoal)', textAlign: 'center', marginBottom: 6 }}>Mengapa Shoes Store?</h2>
          <div className="gold-divider" style={{ margin: '6px auto 28px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                background: '#fff', border: '1px solid var(--border)', borderRadius: 16,
                padding: '24px 20px', textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--charcoal)', marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA (hanya untuk tamu) ── */}
        {!isLoggedIn && (
          <section style={{
            background: 'var(--charcoal)', borderRadius: 20, overflow: 'hidden',
            position: 'relative', marginBottom: 56, padding: '56px 40px', textAlign: 'center',
          }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(184,145,58,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
            <div style={{ position: 'relative' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: '#fff', marginBottom: 12 }}>
                Siap Upgrade Koleksi Sepatumu?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28, fontSize: '1rem' }}>
                Daftar sekarang & dapatkan diskon <strong style={{ color: 'var(--gold-light)' }}>10%</strong> untuk pembelian pertama!
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => navigate('login')}
                  style={{ padding: '12px 32px', background: '#fff', color: 'var(--charcoal)', border: 'none', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = 'var(--charcoal)' }}>
                  Daftar Gratis
                </button>
                <button onClick={() => navigate('katalog')}
                  style={{ padding: '12px 32px', background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', borderRadius: 12, fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  Lihat Katalog →
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      <ScrollTopBtn />
    </div>
  )
}
