export default function Footer({ navigate }) {
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'rgba(255,255,255,0.75)', padding: '56px 0 24px' }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-3xl">👟</span>
              <span className="font-serif text-2xl text-white">Shoes Store</span>
            </div>
            <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>Kenyamanan di setiap langkah Anda.</p>
            <div className="flex gap-2">
              {['📸', '📘', '🎵', '💬'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg flex items-center justify-center text-base transition-all hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Produk */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Produk</p>
            {[['Sneakers', 'katalog'], ['Sepatu Formal', 'katalog'], ['Koleksi Baru', 'katalog'], ['Sale', 'katalog']].map(([label, page]) => (
              <button key={label} onClick={() => navigate(page)}
                className="block text-sm mb-2 text-left transition-colors w-full text-start"
                style={{ color: 'rgba(255,255,255,0.65)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-light)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}>
                {label}
              </button>
            ))}
          </div>

          {/* Kontak */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Kontak</p>
            {[
              ['📞', '0822-2516-3263'],
              ['✉️', 'halo@shoesstore.id'],
              ['📍', 'Jl. Minang Kabau, Bungo, Jambi'],
            ].map(([icon, text]) => (
              <p key={text} className="text-sm mb-2 flex items-start gap-2" style={{ color: 'rgba(255,255,255,0.65)' }}>
                <span>{icon}</span><span>{text}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="border-t mt-12 pt-5 text-center text-xs" style={{ borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)' }}>
          © 2026 Shoes Store. All rights reserved. Dibuat Oleh Dimas Prastyo Aditama.
        </div>
      </div>
    </footer>
  )
}
