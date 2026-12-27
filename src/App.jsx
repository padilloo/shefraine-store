import { useEffect, useState } from 'react';
import { supabase } from './services/supabase';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import LoginModal from './components/LoginModal';
import WishlistDrawer from './components/WishlistDrawer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedGender, setSelectedGender] = useState('semua');
  const [selectedCategory, setSelectedCategory] = useState('semua');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  const [userEmail, setUserEmail] = useState('');
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  useEffect(() => {
    async function loadCatalog() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (error) {
        console.error('Kesalahan memuat produk:', error.message);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    }
    loadCatalog();
  }, []);

  const displayedProducts = products
    .filter((item) => {
      const matchGender = selectedGender === 'semua' || item.gender === selectedGender;
      const matchCategory = selectedCategory === 'semua' || item.category === selectedCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchGender && matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return a.id - b.id;
    });

  const handleAddToCart = (product, size = 'M') => {
    if (!userEmail) {
      setIsLoginOpen(true);
      return;
    }
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, size, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    setIsSubmittingOrder(true);

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const { error } = await supabase.from('orders').insert([
      {
        customer_email: userEmail,
        items: cartItems.map(({ id, name, size, qty, price }) => ({
          id,
          name,
          size,
          qty,
          price,
        })),
        total_price: totalPrice,
      },
    ]);

    setIsSubmittingOrder(false);

    if (error) {
      alert('Gagal menyimpan pesanan: ' + error.message);
      return;
    }

    alert('Pesanan SHEFRAINE berhasil tercatat di database!');
    setCartItems([]);
    setIsCartOpen(false);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        wishlistCount={wishlistIds.length}
        cartCount={totalCartCount}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        userEmail={userEmail}
      />

      <main className="container">
        <HeroCarousel
          onExploreClick={() =>
            document.getElementById('katalog-shefraine')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <FilterBar
          selectedGender={selectedGender}
          setSelectedGender={setSelectedGender}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--espresso-muted)' }}>
            Memuat koleksi SHEFRAINE...
          </div>
        ) : displayedProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--espresso-muted)' }}>
            Tidak ada produk yang sesuai dengan filter pencarian Anda.
          </div>
        ) : (
          <section className="product-grid">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWished={wishlistIds.includes(product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </section>
        )}
      </main>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        userEmail={userEmail}
        onLogin={(email) => {
          setUserEmail(email);
          setIsLoginOpen(false);
        }}
        onLogout={() => {
          setUserEmail('');
          setIsLoginOpen(false);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistedProducts}
        onRemove={handleToggleWishlist}
        onMoveToCart={(product) => handleAddToCart(product, 'M')}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckout}
        isSubmitting={isSubmittingOrder}
      />
    </>
  );
}
