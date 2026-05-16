import { useState, useEffect } from 'react'
import { shoesSizes, paymentMethods } from '../data/products'

export default function CheckoutModal({ product, onClose, onConfirm, showToast }) {
  const [size,    setSize]    = useState('')
  const [color,   setColor]   = useState('')
  const [qty,     setQty]     = useState(1)
  const [payment, setPayment] = useState('')

  useEffect(() => {
    setSize(''); setColor(''); setQty(1); setPayment('')
  }, [product?.id])

  // Close on Escape key
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  if (!product) return null

  const total = product.price * qty
  const fmt   = (n) => 'Rp ' + n.toLocaleString('id-ID')

  const handleConfirm = () => {
    if (!size)    { showToast('⚠️ Pilih ukuran sepatu!', 'error'); return }
    if (!color)   { showToast('⚠️ Pilih warna sepatu!', 'error'); return }
    if (!payment) { showToast('⚠️ Pilih metode pembayaran!', 'error'); return }
    onConfirm({ ...product, size, color, qty, payment, total, cartKey: `${product.id}-${size}-${color}` })
  }

  const labelStyle = {
    display: 'block', fontSize: '0.72rem', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.12em',
    color: 'var(--muted)', marginBottom: 8,
  }

  return (
    <div
      className="modal-overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        {/* Header */}
        <div style={{
          background: 'var(--charcoal)', padding: '20px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '1.05rem', margin: 0, fontWeight: 600 }}>
            🛍 Detail Pemesanan
          </h3>
          <button onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, padding: 4, transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}>
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>

          {/* Product info */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16,
            padding: '14px 16px', borderRadius: 14, marginBottom: 22,
            background: 'var(--cream)', border: '1px solid var(--border)',
          }}>
            <img src={product.image} alt={product.name}
              style={{ width: 72, height: 72, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 4 }}>Produk Dipilih</p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, color: 'var(--charcoal)', margin: '0 0 4px', lineHeight: 1.3 }}>{product.name}</p>
              <p style={{ fontWeight: 700, color: 'var(--gold)', margin: 0, fontSize: '0.95rem' }}>{fmt(product.price)}</p>
            </div>
          </div>

          {/* Ukuran */}
          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Ukuran Sepatu {size && <span style={{ color: 'var(--gold)', textTransform: 'none', letterSpacing: 0 }}>— dipilih: {size}</span>}</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {shoesSizes.map(s => (
                <button key={s} onClick={() => setSize(s)}
                  className={`size-btn ${size === s ? 'selected' : ''}`}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Warna */}
          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Pilihan Warna</label>
            <select value={color} onChange={e => setColor(e.target.value)} className="form-select-custom">
              <option value="" disabled>-- Pilih Warna --</option>
              {product.colors.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Jumlah */}
          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Jumlah</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span style={{ fontWeight: 700, fontSize: '1.2rem', minWidth: 28, textAlign: 'center', color: 'var(--charcoal)' }}>{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted)', marginLeft: 4 }}>pasang</span>
            </div>
          </div>

          {/* Metode Pembayaran */}
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Metode Pembayaran</label>
            <select value={payment} onChange={e => setPayment(e.target.value)} className="form-select-custom">
              <option value="" disabled>-- Pilih Metode --</option>
              {paymentMethods.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          {/* Total */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 18px', borderRadius: 12, marginBottom: 18,
            background: 'var(--cream)', border: '1px solid var(--border)',
          }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--muted)', fontWeight: 500 }}>Total Pembayaran</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--charcoal)' }}>{fmt(total)}</span>
          </div>

          {/* CTA */}
          <button onClick={handleConfirm} className="btn-charcoal"
            style={{ width: '100%', padding: '14px', borderRadius: 14, fontSize: '1rem', letterSpacing: '0.02em' }}>
            ✓ Proses Pesanan
          </button>

          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--muted)', marginTop: 12, marginBottom: 0 }}>
            Klik di luar atau tekan Esc untuk menutup
          </p>
        </div>
      </div>
    </div>
  )
}
