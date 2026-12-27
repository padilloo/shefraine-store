export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onCheckout,
  isSubmitting,
}) {
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className={`overlay-mask ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <aside className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-top">
          <h3>Keranjang Belanja</h3>
          <button
            style={{ background: 'none', border: 'none', fontSize: '1.6rem', cursor: 'pointer', color: 'var(--espresso)' }}
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="drawer-list">
          {cartItems.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--espresso-muted)', marginTop: '3rem' }}>
              Keranjang belanja Anda masih kosong.
            </p>
          ) : (
            cartItems.map((item) => (
              <div className="drawer-row" key={`${item.id}-${item.size}`}>
                <img src={item.img} alt={item.name} />
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.94rem' }}>{item.name}</h4>
                  <span style={{ fontSize: '0.76rem', color: 'var(--espresso-muted)' }}>
                    Ukuran: {item.size}
                  </span>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--maroon)', marginTop: '0.2rem' }}>
                    Rp {(item.price * item.qty).toLocaleString('id-ID')}
                  </p>
                  <div className="qty-box">
                    <button
                      className="qty-step"
                      onClick={() => onUpdateQty(item.id, item.size, -1)}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{item.qty}</span>
                    <button
                      className="qty-step"
                      onClick={() => onUpdateQty(item.id, item.size, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-bottom">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 800,
              marginBottom: '1rem',
            }}
          >
            <span>Subtotal</span>
            <span style={{ color: 'var(--maroon)' }}>
              Rp {totalAmount.toLocaleString('id-ID')}
            </span>
          </div>
          <button
            className="btn-maroon"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onCheckout}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Menyimpan Pesanan...' : 'Checkout Sekarang'}
          </button>
        </div>
      </aside>
    </div>
  );
}
