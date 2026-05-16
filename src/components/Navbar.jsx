import { useState, useEffect, useCallback, useRef } from 'react'

export default function Navbar({ page, navigate, isLoggedIn, user, cart, onLogout, removeFromCart, updateCartQty, onSearch, onSearchClear }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [cartOpen,    setCartOpen]    = useState(false)
  const [searchVal,   setSearchVal]   = useState('')
  const [cartAnimKey, setCartAnimKey] = useState(0)
  const searchRef = useRef(null)

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const fmt = (n) => 'Rp ' + n.toLocaleString('id-ID')

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (totalItems > 0) setCartAnimKey(k => k + 1)
  }, [totalItems])

  // Tutup cart dan mobile menu saat klik di luar
  useEffect(() => {
    const fn = (e) => {
      if (cartOpen && !e.target.closest('[data-cart-area]')) setCartOpen(false)
      if (mobileOpen && !e.target.closest('[data-nav-area]'))  setMobileOpen(false)
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [cartOpen, mobileOpen])

  const goTo = useCallback((p) => {
    setCartOpen(false); setMobileOpen(false)
    navigate(p)
  }, [navigate])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchVal.trim()
    if (!q) return
    onSearch(q)
  }

  const clearSearch = () => {
    setSearchVal('')
    onSearchClear()
    searchRef.current?.focus()
  }

  // ── Styles inline agar tidak bergantung pada Tailwind arbitrary values ──
  const navStyle = {
    position: 'sticky', top: 0, zIndex: 50,
    background: scrolled ? 'rgba(247,243,238,0.97)' : 'var(--cream)',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: '1px solid var(--border)',
    transition: 'all 0.3s ease',
    boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.06)' : 'none',
  }

  return (
    <nav style={navStyle} data-nav-area>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 64 }}>

          {/* ── LOGO ── */}
          <button onClick={() => goTo('home')}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
            <span style={{ fontSize: 24 }}>👟</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1.25rem', color: 'var(--charcoal)' }}>
              Shoes Store
            </span>
          </button>

          {/* ── NAV LINKS desktop ── */}
          <div style={{ display: 'flex', gap: 4, marginLeft: 8 }} className="hidden md:flex">
            {[{ id: 'home', label: 'Home' }, { id: 'katalog', label: 'Katalog' }].map(l => (
              <button key={l.id} onClick={() => goTo(l.id)}
                style={{
                  padding: '6px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: 'transparent', fontSize: '0.9rem', fontWeight: 500,
                  color: page === l.id ? 'var(--gold)' : 'var(--charcoal)',
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.color = page === l.id ? 'var(--gold)' : 'var(--charcoal)'}
              >{l.label}</button>
            ))}
          </div>

          <div style={{ flex: 1 }} />

          {/* ── SEARCH desktop ── */}
          <form onSubmit={handleSearchSubmit}
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            className="hidden sm:flex">
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.85rem', pointerEvents: 'none', color: 'var(--muted)' }}>🔍</span>
              <input
                ref={searchRef}
                type="search"
                value={searchVal}
                onChange={e => { setSearchVal(e.target.value); if (!e.target.value) onSearchClear() }}
                placeholder="Cari produk..."
                className="search-input"
                style={{ minWidth: 180, paddingRight: searchVal ? 32 : 16 }}
                autoComplete="off"
              />
              {searchVal && (
                <button type="button" onClick={clearSearch}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1 }}>✕</button>
              )}
            </div>
            <button type="submit" className="btn-charcoal"
              style={{ padding: '8px 18px', borderRadius: 50, fontSize: '0.85rem' }}>
              Cari
            </button>
          </form>

          {/* ── CART ── */}
          <div style={{ position: 'relative' }} data-cart-area>
            <button
              onClick={() => setCartOpen(o => !o)}
              style={{
                position: 'relative', display: 'flex', alignItems: 'center', gap: 6,
                padding: '7px 16px', borderRadius: 50, border: 'none', cursor: 'pointer',
                background: cartOpen ? 'var(--gold)' : 'var(--charcoal)', color: '#fff',
                fontSize: '0.85rem', fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { if (!cartOpen) e.currentTarget.style.background = 'var(--gold)' }}
              onMouseLeave={e => { if (!cartOpen) e.currentTarget.style.background = 'var(--charcoal)' }}
            >
              🛍 Keranjang
              {totalItems > 0 && (
                <span key={cartAnimKey}
                  style={{
                    position: 'absolute', top: -6, right: -6,
                    background: '#e63946', color: '#fff',
                    fontSize: '0.65rem', fontWeight: 700,
                    minWidth: 18, height: 18, borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0 4px', boxShadow: '0 2px 6px rgba(230,57,70,0.4)',
                    animation: 'scaleIn 0.2s ease',
                  }}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* ── CART DROPDOWN ── */}
            {cartOpen && (
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 10px)',
                width: 320, background: '#fff', borderRadius: 16,
                boxShadow: '0 16px 48px rgba(0,0,0,0.15)', border: '1px solid var(--border)',
                zIndex: 100, overflow: 'hidden', animation: 'scaleIn 0.2s ease',
              }}>
                {/* Header */}
                <div style={{ background: 'var(--charcoal)', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1rem' }}>🛍 Keranjang</span>
                  {totalItems > 0 && (
                    <span style={{ fontSize: '0.72rem', background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '2px 10px', borderRadius: 20 }}>
                      {totalItems} item
                    </span>
                  )}
                </div>

                {/* Items */}
                <div style={{ maxHeight: 280, overflowY: 'auto', padding: cart.length > 0 ? '8px 16px' : 0 }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--muted)' }}>
                      <div style={{ fontSize: '2.5rem', marginBottom: 8, opacity: 0.3 }}>🛍</div>
                      <p style={{ fontSize: '0.875rem' }}>Keranjang masih kosong</p>
                    </div>
                  ) : cart.map(item => (
                    <div key={item.cartKey} className="cart-item">
                      <img src={item.image} alt={item.name}
                        style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--charcoal)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 2 }}>{item.name}</p>
                        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 4 }}>Uk.{item.size} · {item.color}</p>
                        {/* Qty controls */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button onClick={() => updateCartQty(item.cartKey, -1)}
                            style={{ width: 22, height: 22, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--cream)', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>−</button>
                          <span style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{item.qty}</span>
                          <button onClick={() => updateCartQty(item.cartKey, 1)}
                            style={{ width: 22, height: 22, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--cream)', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>+</button>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--charcoal)', whiteSpace: 'nowrap' }}>{fmt(item.price * item.qty)}</span>
                        <button onClick={() => removeFromCart(item.cartKey)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.72rem', color: 'var(--muted)', padding: 0, transition: 'color 0.15s', fontFamily: "'DM Sans', sans-serif" }}
                          onMouseEnter={e => e.currentTarget.style.color = '#e63946'}
                          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}>
                          hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                  <div style={{ padding: '12px 16px 16px', borderTop: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Total</span>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '1.1rem', color: 'var(--charcoal)' }}>{fmt(totalPrice)}</span>
                    </div>
                    <button className="btn-charcoal"
                      style={{ width: '100%', padding: '11px', borderRadius: 12, fontSize: '0.9rem' }}
                      onClick={() => { setCartOpen(false); alert('Terima kasih! Pesanan dikonfirmasi. 🎉') }}>
                      Checkout Semua →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── USER / LOGIN ── */}
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden sm:flex">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 10, border: '1px solid var(--border)', background: '#fff' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--gold)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0 }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--charcoal)', maxWidth: 90, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.name}
                </span>
              </div>
              <button onClick={onLogout}
                style={{ fontSize: '0.8rem', color: 'var(--muted)', border: '1px solid var(--border)', borderRadius: 10, padding: '6px 12px', background: 'none', cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'DM Sans', sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.color = '#e63946'; e.currentTarget.style.borderColor = '#e63946' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
                Keluar
              </button>
            </div>
          ) : (
            <button onClick={() => goTo('login')}
              className="hidden sm:block"
              style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gold)', background: 'none', border: '1.5px solid var(--gold)', borderRadius: 10, padding: '6px 16px', cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--gold)' }}>
              Masuk
            </button>
          )}

          {/* ── HAMBURGER ── */}
          <button onClick={() => setMobileOpen(o => !o)}
            style={{ display: 'none', padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'none', cursor: 'pointer', fontSize: '1.1rem', lineHeight: 1 }}
            className="flex md:hidden">
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* ── MOBILE MENU ── */}
        {mobileOpen && (
          <div style={{ borderTop: '1px solid var(--border)', background: '#fff', padding: 12, animation: 'fadeInUp 0.2s ease' }}>
            {/* Mobile search */}
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.82rem', color: 'var(--muted)' }}>🔍</span>
                <input type="search" value={searchVal}
                  onChange={e => { setSearchVal(e.target.value); if (!e.target.value) onSearchClear() }}
                  placeholder="Cari produk..." className="search-input" style={{ width: '100%' }} autoComplete="off" />
              </div>
              <button type="submit" className="btn-charcoal" style={{ padding: '8px 16px', borderRadius: 50, fontSize: '0.82rem', flexShrink: 0 }}>Cari</button>
            </form>

            {[{ id: 'home', label: '🏠 Home' }, { id: 'katalog', label: '🛍 Katalog' }].map(l => (
              <button key={l.id} onClick={() => goTo(l.id)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px',
                  borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  fontFamily: "'DM Sans', sans-serif', marginBottom: 2",
                  background: page === l.id ? 'var(--cream)' : 'transparent',
                  color: page === l.id ? 'var(--gold)' : 'var(--charcoal)',
                  transition: 'all 0.15s',
                }}>
                {l.label}
              </button>
            ))}

            {isLoggedIn && (
              <button onClick={onLogout}
                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, fontFamily: "'DM Sans', sans-serif", background: 'transparent', color: '#e63946', marginTop: 4 }}>
                🚪 Keluar ({user?.name})
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
