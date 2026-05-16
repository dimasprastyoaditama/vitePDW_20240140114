import { useState, memo } from 'react'

function Stars({ rating }) {
  return (
    <span style={{ color: 'var(--gold)', fontSize: '0.82rem', letterSpacing: '1px' }}>
      {Array.from({ length: 5 }, (_, i) => {
        if (i < Math.floor(rating)) return '★'
        if (i < rating)             return '⯨'
        return '☆'
      }).join('')}
    </span>
  )
}

const BADGE_STYLE = {
  'NEW':         { bg: 'var(--gold)',     color: '#fff' },
  'HOT':         { bg: '#e63946',         color: '#fff' },
  'SALE':        { bg: '#2d6a4f',         color: '#fff' },
  'BEST SELLER': { bg: 'var(--charcoal)', color: '#fff' },
}

const ProductCard = memo(function ProductCard({ product, onBuy }) {
  const [wished, setWished] = useState(false)
  const [buying, setBuying] = useState(false)

  const fmt   = (n) => 'Rp ' + n.toLocaleString('id-ID')
  const badge = product.badge ? BADGE_STYLE[product.badge] : null

  const handleBuy = () => {
    setBuying(true)
    setTimeout(() => setBuying(false), 300)
    onBuy(product)
  }

  const handleWish = (e) => {
    e.stopPropagation()
    setWished(w => !w)
  }

  return (
    <article className="card-hover bg-white rounded-2xl border overflow-hidden flex flex-col h-full"
      style={{ borderColor: 'var(--border)', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>

      {/* ── IMAGE ── */}
      <div className="img-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />

        {/* Badge kiri */}
        {badge && (
          <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider z-10"
            style={{ background: badge.bg, color: badge.color, letterSpacing: '0.07em' }}>
            {product.badge}
          </span>
        )}

        {/* Diskon kanan-atas */}
        {product.discount > 0 && (
          <span className="absolute top-3 right-10 text-[10px] font-bold px-2 py-0.5 rounded-full z-10"
            style={{ background: 'rgba(230,57,70,0.9)', color: '#fff' }}>
            -{product.discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          className={`wishlist-btn ${wished ? 'active' : ''}`}
          onClick={handleWish}
          title={wished ? 'Hapus dari Wishlist' : 'Simpan ke Wishlist'}
          aria-label="wishlist"
        >
          {wished ? '♥' : '♡'}
        </button>
      </div>

      {/* ── BODY ── */}
      <div className="p-5 flex flex-col flex-1">
        {/* Brand */}
        <p className="text-[11px] font-bold uppercase tracking-widest mb-1.5"
          style={{ color: 'var(--gold)' }}>
          {product.brand}
        </p>

        {/* Name */}
        <h3 className="font-serif font-semibold leading-snug mb-2 text-base"
          style={{ color: 'var(--charcoal)', flexGrow: 1 }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <Stars rating={product.rating} />
          <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
            {product.rating.toFixed(1)} ({product.reviews} ulasan)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mt-auto pt-3"
          style={{ borderTop: '1px solid var(--border)' }}>
          <div>
            {product.originalPrice && (
              <p className="text-xs line-through leading-none mb-0.5" style={{ color: 'var(--muted)' }}>
                {fmt(product.originalPrice)}
              </p>
            )}
            <p className="font-bold text-xl leading-none font-serif" style={{ color: 'var(--charcoal)' }}>
              {fmt(product.price)}
            </p>
          </div>

          {/* Buy button */}
          <button
            onClick={handleBuy}
            style={{
              background: buying ? 'var(--gold)' : 'var(--charcoal)',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: '9px 16px',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: '0.02em',
              transform: buying ? 'scale(0.96)' : 'scale(1)',
              flexShrink: 0,
            }}
            onMouseEnter={e => { if (!buying) e.currentTarget.style.background = 'var(--gold)' }}
            onMouseLeave={e => { if (!buying) e.currentTarget.style.background = 'var(--charcoal)' }}
          >
            🛍 Beli
          </button>
        </div>
      </div>
    </article>
  )
})

export default ProductCard
