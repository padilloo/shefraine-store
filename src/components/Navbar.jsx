export default function Navbar({
  searchQuery,
  setSearchQuery,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  onOpenLogin,
  userEmail,
}) {
  return (
    <header className="shefraine-nav">
      <div className="brand-wrap">
        <div className="brand-monogram">S</div>
        <h1 className="brand-name">SHEFRAINE</h1>
      </div>

      <div className="nav-actions">
        <div className="search-box">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            placeholder="Cari koleksi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="icon-trigger" onClick={onOpenWishlist} aria-label="Wishlist">
          <i className="fa-regular fa-heart"></i>
          {wishlistCount > 0 && <span className="count-badge">{wishlistCount}</span>}
        </button>

        <button className="icon-trigger" onClick={onOpenCart} aria-label="Keranjang">
          <i className="fa-solid fa-bag-shopping"></i>
          {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
        </button>

        <button
          className={`session-btn ${userEmail ? 'logged' : ''}`}
          onClick={onOpenLogin}
        >
          {userEmail ? userEmail.split('@')[0] : 'Masuk'}
        </button>
      </div>
    </header>
  );
}
