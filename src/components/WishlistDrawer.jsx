export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onRemove,
  onMoveToCart,
}) {
  return (
    <div className={`overlay-mask ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <aside className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-top">
          <h3>Wishlist ({items.length})</h3>
          <button
            style={{ background: 'none', border: 'none', fontSize: '1.6rem', cursor: 'pointer', color: 'var(--espresso)' }}
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="drawer-list">
          {items.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--espresso-muted)', marginTop: '3rem' }}>
              Belum ada koleksi yang disimpan di wishlist.
            </p>
          ) : (
            items.map((item) => (
              <div className="drawer-row" key={item.id}>
                <img src={item.img} alt={item.name} />
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.94rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                  <p style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--maroon)' }}>
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.6rem' }}>
                    <button
                      style={{
                        background: 'var(--espresso)',
                        color: 'var(--ivory-card)',
                        border: 'none',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                      onClick={() => onMoveToCart(item)}
                    >
                      + Keranjang
                    </button>
                    <button
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--maroon)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                      onClick={() => onRemove(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
