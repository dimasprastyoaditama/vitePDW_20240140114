import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import ProductCard from '../components/ProductCard'
import { products, categories, brands } from '../data/products'

const SORT_OPTIONS = [
  { value: 'default',    label: 'Terpopuler'       },
  { value: 'price-asc',  label: 'Harga: Terendah'  },
  { value: 'price-desc', label: 'Harga: Tertinggi' },
  { value: 'rating',     label: 'Rating Terbaik'   },
  { value: 'name',       label: 'A–Z'              },
]

const MAX_PRICE = 2000000

export default function Katalog({ onBuy, navigate, isLoggedIn, externalSearch, onExternalSearchConsumed }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeBrand,    setActiveBrand]    = useState('Semua')
  const [sort,           setSort]           = useState('default')
  const [search,         setSearch]         = useState('')
  const [maxPrice,       setMaxPrice]       = useState(MAX_PRICE)
  const [filterOpen,     setFilterOpen]     = useState(false)
  const headerRef = useRef(null)

  // Menerima search query dari Navbar
  useEffect(() => {
    if (externalSearch) {
      setSearch(externalSearch)
      onExternalSearchConsumed()
    }
  }, [externalSearch, onExternalSearchConsumed])

  const filtered = useMemo(() => {
    let r = [...products]
    if (activeCategory !== 'all') r = r.filter(p => p.category === activeCategory)
    if (activeBrand !== 'Semua')  r = r.filter(p => p.brand === activeBrand)
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }
    r = r.filter(p => p.price <= maxPrice)
    switch (sort) {
      case 'price-asc':  r.sort((a, b) => a.price - b.price); break
      case 'price-desc': r.sort((a, b) => b.price - a.price); break
      case 'rating':     r.sort((a, b) => b.rating - a.rating); break
      case 'name':       r.sort((a, b) => a.name.localeCompare(b.name)); break
    }
    return r
  }, [activeCategory, activeBrand, sort, search, maxPrice])

  const activeCount = [
    activeCategory !== 'all',
    activeBrand !== 'Semua',
    maxPrice < MAX_PRICE,
    search.trim() !== '',
  ].filter(Boolean).length

  const resetFilters = useCallback(() => {
    setActiveCategory('all'); setActiveBrand('Semua')
    setSearch(''); setMaxPrice(MAX_PRICE); setSort('default')
  }, [])

  const fmtPrice = (n) => `Rp ${Math.round(n / 1000)}rb`

  // ── SIDEBAR CONTENT ──────────────────────────────────────────
  const SidebarContent = ({ onClose }) => (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontWeight: 600, color: 'var(--charcoal)', fontFamily: "'DM Sans', sans-serif" }}>Filter</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {activeCount > 0 && (
            <span style={{ fontSize: '0.7rem', fontWeight: 700, background: 'var(--gold)', color: '#fff', padding: '2px 8px', borderRadius: 20 }}>{activeCount} aktif</span>
          )}
          {onClose && (
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: 'var(--muted)', lineHeight: 1 }}>✕</button>
          )}
        </div>
      </div>
      <div style={{ padding: 20 }}>

        {/* Kategori */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--muted)', marginBottom: 10 }}>Kategori</p>
          {categories.map(cat => (
            <button key={cat.id}
              onClick={() => { setActiveCategory(cat.id); onClose?.() }}
              style={{
                display: 'flex', alignItems: 'center', width: '100%', textAlign: 'left',
                padding: '8px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: activeCategory === cat.id ? 'rgba(184,145,58,0.1)' : 'transparent',
                color: activeCategory === cat.id ? 'var(--gold)' : 'var(--muted)',
                fontWeight: activeCategory === cat.id ? 700 : 400,
                fontSize: '0.875rem', fontFamily: "'DM Sans', sans-serif",
                marginBottom: 2, transition: 'all 0.15s', gap: 8,
              }}>
              <span>{cat.icon}</span>
              <span style={{ flex: 1 }}>{cat.label}</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                {cat.id === 'all' ? products.length : products.filter(p => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Brand */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--muted)', marginBottom: 10 }}>Brand</p>
          <div style={{ maxHeight: 160, overflowY: 'auto' }}>
            {brands.map(b => (
              <button key={b}
                onClick={() => { setActiveBrand(b); onClose?.() }}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: activeBrand === b ? 'rgba(184,145,58,0.1)' : 'transparent',
                  color: activeBrand === b ? 'var(--gold)' : 'var(--muted)',
                  fontWeight: activeBrand === b ? 700 : 400,
                  fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif",
                  marginBottom: 2, transition: 'all 0.15s',
                }}>
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Harga */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--muted)', marginBottom: 10 }}>Harga Maksimum</p>
          <input type="range" min={300000} max={MAX_PRICE} step={50000} value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold)', cursor: 'pointer' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: 4 }}>
            <span style={{ color: 'var(--muted)' }}>Rp 300rb</span>
            <span style={{ color: 'var(--gold)', fontWeight: 700 }}>{fmtPrice(maxPrice)}</span>
          </div>
        </div>

        {/* Reset */}
        {activeCount > 0 && (
          <button onClick={() => { resetFilters(); onClose?.() }}
            style={{
              width: '100%', padding: '8px', borderRadius: 10,
              border: '1px solid var(--border)', background: 'none', cursor: 'pointer',
              fontSize: '0.82rem', color: 'var(--muted)', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#e63946'; e.currentTarget.style.borderColor = '#e63946' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
            Hapus Semua Filter
          </button>
        )}
      </div>
    </div>
  )

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      {/* ── HEADER ── */}
      <div ref={headerRef} style={{ background: '#fff', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
            <div>
              <p className="section-label">Belanja</p>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem, 3vw, 2rem)', color: 'var(--charcoal)', margin: '0 0 4px', fontWeight: 700 }}>
                Katalog <span style={{ color: 'var(--gold)' }}>Produk</span>
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: 0 }}>
                <strong style={{ color: 'var(--charcoal)' }}>{filtered.length}</strong> produk ditemukan
              </p>
            </div>

            {!isLoggedIn && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                borderRadius: 12, border: '1px solid var(--border)', background: 'var(--cream)',
              }}>
                <span style={{ fontSize: '1.2rem' }}>🔒</span>
                <div>
                  <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--charcoal)', margin: '0 0 2px' }}>Login untuk membeli</p>
                  <button onClick={() => navigate('login')}
                    style={{ fontSize: '0.78rem', color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontFamily: "'DM Sans', sans-serif" }}>
                    Masuk sekarang →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', maxWidth: 520 }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '0.875rem', color: 'var(--muted)', pointerEvents: 'none' }}>🔍</span>
            <input type="text" value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari nama produk, brand..."
              className="search-input" style={{ width: '100%', paddingRight: search ? 36 : 16 }} />
            {search && (
              <button onClick={() => setSearch('')}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1 }}>✕</button>
            )}
          </div>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px 48px', display: 'flex', gap: 24 }}>

        {/* Sidebar desktop */}
        <aside style={{ width: 220, flexShrink: 0, display: 'none' }} className="lg:block">
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 16, position: 'sticky', top: 88, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <SidebarContent />
          </div>
        </aside>

        {/* Products area */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            {/* Category pills */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  style={{ padding: '6px 16px', fontSize: '0.82rem' }}>
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Mobile filter + Sort */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {/* Mobile filter button */}
              <button onClick={() => setFilterOpen(o => !o)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 14px', borderRadius: 50, border: '1.5px solid var(--border)',
                  background: filterOpen ? 'var(--charcoal)' : '#fff',
                  color: filterOpen ? '#fff' : 'var(--charcoal)',
                  cursor: 'pointer', fontSize: '0.82rem', fontWeight: 500,
                  fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
                }}
                className="lg:hidden">
                🎚 Filter
                {activeCount > 0 && (
                  <span style={{ background: 'var(--gold)', color: '#fff', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700 }}>{activeCount}</span>
                )}
              </button>

              {/* Sort */}
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{
                  border: '1.5px solid var(--border)', borderRadius: 50,
                  padding: '7px 14px', background: '#fff', fontSize: '0.82rem',
                  color: 'var(--charcoal)', cursor: 'pointer', outline: 'none',
                  fontFamily: "'DM Sans', sans-serif",
                  appearance: 'auto', WebkitAppearance: 'auto',
                }}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Mobile filter panel */}
          {filterOpen && (
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 16, marginBottom: 16, overflow: 'hidden', animation: 'fadeInUp 0.2s ease', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <SidebarContent onClose={() => setFilterOpen(false)} />
            </div>
          )}

          {/* Products Grid */}
          {filtered.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
              {filtered.map((p, i) => (
                <div key={p.id} className="animate-fadeInUp" style={{ animationDelay: `${(i % 9) * 0.05}s` }}>
                  <ProductCard product={p} onBuy={onBuy} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 20px', animation: 'scaleIn 0.3s ease' }}>
              <div style={{ fontSize: '4rem', marginBottom: 16, opacity: 0.35 }}>🔍</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: 'var(--charcoal)', marginBottom: 8 }}>Produk tidak ditemukan</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 24 }}>Coba ubah kata kunci atau hapus beberapa filter</p>
              <button onClick={resetFilters} className="btn-charcoal"
                style={{ padding: '10px 28px', borderRadius: 12, fontSize: '0.9rem' }}>
                Reset Semua Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
