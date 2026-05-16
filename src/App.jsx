import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Katalog from './pages/Katalog'
import Login from './pages/Login'
import CheckoutModal from './components/CheckoutModal'
import { ToastContainer, useToast } from './components/Toast'

export default function App() {
  const [page,       setPage]       = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user,       setUser]       = useState(null)
  const [cart,       setCart]       = useState([])
  const [checkout,   setCheckout]   = useState(null)
  const [extSearch,  setExtSearch]  = useState('')

  // ✅ SEMUA HOOKS HARUS DI ATAS — sebelum conditional return apapun
  // Melanggar aturan ini (Rules of Hooks) menyebabkan crash blank page setelah login
  const { toasts, showToast } = useToast()

  const navigate = useCallback((p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleLogin = useCallback((userData) => {
    setIsLoggedIn(true)
    setUser(userData)
    setPage('home')
  }, [])

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false)
    setUser(null)
    setCart([])
    setPage('home')
  }, [])

  const addToCart = useCallback((cartItem) => {
    setCart(prev => {
      const exists = prev.find(i => i.cartKey === cartItem.cartKey)
      if (exists) {
        return prev.map(i =>
          i.cartKey === cartItem.cartKey ? { ...i, qty: i.qty + cartItem.qty } : i
        )
      }
      return [...prev, cartItem]
    })
  }, [])

  const removeFromCart = useCallback((cartKey) => {
    setCart(prev => prev.filter(i => i.cartKey !== cartKey))
    showToast('Item dihapus dari keranjang')
  }, [showToast])

  const updateCartQty = useCallback((cartKey, delta) => {
    setCart(prev =>
      prev
        .map(i => i.cartKey === cartKey ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }, [])

  const handleBuy = useCallback((product) => {
    setCheckout(product)
  }, [])

  const handleCheckoutConfirm = useCallback((cartItem) => {
    addToCart(cartItem)
    setCheckout(null)
    showToast(`✅ ${cartItem.name} berhasil dipesan!`, 'success')
  }, [addToCart, showToast])

  const handleSearch = useCallback((q) => {
    setExtSearch(q)
    setPage('katalog')
  }, [])

  const handleSearchClear = useCallback(() => {
    setExtSearch('')
  }, [])

  // ✅ Sekarang boleh conditional return — semua hooks sudah dipanggil di atas
  if (!isLoggedIn) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <ToastContainer toasts={toasts} />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar
        page={page}
        navigate={navigate}
        isLoggedIn={isLoggedIn}
        user={user}
        cart={cart}
        onLogout={handleLogout}
        removeFromCart={removeFromCart}
        updateCartQty={updateCartQty}
        onSearch={handleSearch}
        onSearchClear={handleSearchClear}
      />

      <main className="flex-1">
        {page === 'home' && (
          <Home navigate={navigate} onBuy={handleBuy} isLoggedIn={isLoggedIn} />
        )}
        {page === 'katalog' && (
          <Katalog
            navigate={navigate}
            onBuy={handleBuy}
            isLoggedIn={isLoggedIn}
            externalSearch={extSearch}
            onExternalSearchConsumed={handleSearchClear}
          />
        )}
      </main>

      <Footer navigate={navigate} />

      {checkout && (
        <CheckoutModal
          product={checkout}
          onClose={() => setCheckout(null)}
          onConfirm={handleCheckoutConfirm}
          showToast={showToast}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  )
}
