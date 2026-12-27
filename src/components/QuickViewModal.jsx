import { useState } from 'react';

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) return null;

  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="overlay-mask open" onClick={onClose}>
      <div
        className="dialog-card quickview-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        <img src={product.img} alt={product.name} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--espresso-muted)',
              letterSpacing: '0.9px',
            }}
          >
            {product.gender} • {product.category}
          </span>
          <h3 style={{ fontSize: '1.45rem', margin: '0.4rem 0', color: 'var(--espresso)' }}>
            {product.name}
          </h3>
          <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--maroon)' }}>
            Rp {product.price.toLocaleString('id-ID')}
          </p>
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--espresso-muted)',
              lineHeight: 1.6,
              marginTop: '0.75rem',
            }}
          >
            {product.description}
          </p>

          <div style={{ marginTop: '1rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Pilih Ukuran:</span>
            <div className="size-selector">
              {sizes.map((sz) => (
                <button
                  key={sz}
                  className={`size-option ${selectedSize === sz ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <button
            className="btn-maroon"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => {
              onAddToCart(product, selectedSize);
              onClose();
            }}
          >
            Tambahkan ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
