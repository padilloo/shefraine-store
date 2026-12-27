export default function ProductCard({
  product,
  isWished,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  return (
    <article className="product-card">
      <div className="card-media">
        <img
          src={product.img}
          alt={product.name}
          onError={(e) => {
            e.target.src = 'https://picsum.photos/400/460';
          }}
        />
        <span className="category-chip">
          {product.gender} • {product.category}
        </span>
        <button
          className="detail-btn"
          onClick={() => onQuickView(product)}
        >
          Detail
        </button>
      </div>

      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="price-label">Rp {product.price.toLocaleString('id-ID')}</p>

        <div className="card-actions">
          <button
            className="cart-add-btn"
            onClick={() => onAddToCart(product, 'M')}
          >
            + Keranjang
          </button>
          <button
            className={`wishlist-toggle ${isWished ? 'active' : ''}`}
            onClick={() => onToggleWishlist(product.id)}
            aria-label="Simpan ke Wishlist"
          >
            <i className={`${isWished ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
          </button>
        </div>
      </div>
    </article>
  );
}
