export const products = [
  { id: 1, name: 'Sneakers Puma Classic',    brand: 'Puma',        category: 'sneakers', price: 850000,  originalPrice: 1050000, discount: 19, rating: 4.5, reviews: 128, image: '/sepatu sneakers1.jpeg', badge: 'NEW',          colors: ['Hitam', 'Putih', 'Abu-abu'] },
  { id: 2, name: 'Sneakers Adidas Sport',    brand: 'Adidas',      category: 'sneakers', price: 920000,  originalPrice: 1150000, discount: 20, rating: 5.0, reviews: 214, image: '/sepatu sneakers2.jpeg', badge: null,           colors: ['Hitam', 'Navy', 'Putih'] },
  { id: 3, name: 'Sneakers Nike Casual',     brand: 'Nike',        category: 'sneakers', price: 750000,  originalPrice: 950000,  discount: 21, rating: 4.0, reviews: 87,  image: '/sepatu sneakers3.jpeg', badge: 'SALE',         colors: ['Putih', 'Hitam', 'Merah'] },
  { id: 4, name: 'Sneakers New Balance 574', brand: 'New Balance', category: 'sneakers', price: 1100000, originalPrice: 1350000, discount: 19, rating: 4.8, reviews: 156, image: '/sepatu sneakers1.jpeg', badge: null,           colors: ['Abu-abu', 'Navy', 'Hitam'] },
  { id: 5, name: 'Sneakers Vans Old Skool',  brand: 'Vans',        category: 'sneakers', price: 680000,  originalPrice: 850000,  discount: 20, rating: 4.6, reviews: 203, image: '/sepatu sneakers2.jpeg', badge: 'HOT',          colors: ['Hitam/Putih', 'Navy', 'Merah'] },
  { id: 6, name: 'Sepatu Formal Black',      brand: 'Premium',     category: 'formal',   price: 450000,  originalPrice: 550000,  discount: 18, rating: 4.5, reviews: 63,  image: '/sepatu formal1.jpeg',   badge: null,           colors: ['Hitam'] },
  { id: 7, name: 'Sepatu Formal Brown',      brand: 'Classic',     category: 'formal',   price: 475000,  originalPrice: 590000,  discount: 19, rating: 5.0, reviews: 195, image: '/sepatu formal2.jpeg',   badge: 'BEST SELLER',  colors: ['Coklat', 'Hitam'] },
  { id: 8, name: 'Sepatu Formal Elegant',    brand: 'Elegant',     category: 'formal',   price: 520000,  originalPrice: 650000,  discount: 20, rating: 4.5, reviews: 142, image: '/sepatu formal3.jpeg',   badge: null,           colors: ['Hitam', 'Coklat Tua'] },
  { id: 9, name: 'Oxford Leather Premium',   brand: 'Bally',       category: 'formal',   price: 890000,  originalPrice: 1100000, discount: 19, rating: 4.7, reviews: 89,  image: '/sepatu formal1.jpeg',   badge: 'NEW',          colors: ['Hitam', 'Coklat', 'Burgundy'] },
]

export const categories = [
  { id: 'all',      label: 'Semua',    icon: '🛍️' },
  { id: 'sneakers', label: 'Sneakers', icon: '👟' },
  { id: 'formal',   label: 'Formal',   icon: '👞' },
]

export const brands = ['Semua', 'Puma', 'Adidas', 'Nike', 'New Balance', 'Vans', 'Premium', 'Classic', 'Elegant', 'Bally']

export const shoesSizes = ['39', '40', '41', '42', '43']

export const paymentMethods = [
  'COD (Bayar di Tempat)',
  'Transfer Bank (BCA, Mandiri, BNI, BRI)',
  'QRIS',
]

export const heroSlides = [
  { img: '/sepatu sneakers1.jpeg', title: 'Koleksi Sneakers Terbaru', desc: 'Gaya kasual yang tak lekang waktu' },
  { img: '/sepatu formal1.jpeg',   title: 'Sepatu Formal Eksklusif',  desc: 'Tampil profesional di setiap momen' },
  { img: '/sepatu sneakers3.jpeg', title: 'Sport & Style',            desc: 'Performa tinggi, tampilan memukau' },
]
