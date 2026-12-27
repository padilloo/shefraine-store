export default function FilterBar({
  selectedGender,
  setSelectedGender,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
}) {
  const genders = [
    { label: 'Semua', value: 'semua' },
    { label: 'Pria', value: 'pria' },
    { label: 'Wanita', value: 'wanita' },
  ];

  const categories = [
    { label: 'Semua Kategori', value: 'semua' },
    { label: 'Atasan', value: 'atasan' },
    { label: 'Bawahan', value: 'bawahan' },
    { label: 'Outerwear', value: 'outerwear' },
    { label: 'Gaun', value: 'gaun' },
    { label: 'Aksesoris', value: 'aksesoris' },
  ];

  return (
    <div className="filter-toolbar" id="katalog-shefraine">
      <div className="tab-group">
        {genders.map((g) => (
          <button
            key={g.value}
            className={`tab-pill ${selectedGender === g.value ? 'active' : ''}`}
            onClick={() => setSelectedGender(g.value)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="tab-group">
        {categories.map((c) => (
          <button
            key={c.value}
            className={`tab-pill ${selectedCategory === c.value ? 'active' : ''}`}
            onClick={() => setSelectedCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <select
        className="sort-dropdown"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="default">Urutkan: Koleksi Terbaru</option>
        <option value="price-asc">Harga: Terendah ke Tertinggi</option>
        <option value="price-desc">Harga: Tertinggi ke Terendah</option>
      </select>
    </div>
  );
}
