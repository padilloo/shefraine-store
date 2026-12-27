import { useState } from 'react';

export default function LoginModal({ isOpen, onClose, userEmail, onLogin, onLogout }) {
  const [emailInput, setEmailInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onLogin(emailInput.trim());
    setEmailInput('');
  };

  return (
    <div className="overlay-mask open" onClick={onClose}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        {userEmail ? (
          <div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Sesi Pelanggan</h3>
            <p style={{ color: 'var(--espresso-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Anda masuk menggunakan alamat <strong>{userEmail}</strong>.
            </p>
            <button
              className="session-btn"
              style={{ width: '100%' }}
              onClick={onLogout}
            >
              Keluar dari Akun
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Masuk ke SHEFRAINE</h3>
            <p style={{ color: 'var(--espresso-muted)', fontSize: '0.88rem' }}>
              Masukkan alamat email Anda untuk menyimpan transaksi pesanan ke database.
            </p>
            <input
              type="email"
              className="email-input"
              placeholder="nama@email.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn-maroon"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Lanjutkan
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
