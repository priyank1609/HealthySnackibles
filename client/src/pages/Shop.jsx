import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import ProductCard from '../components/ProductCard';

const categories = [
  { value: 'all', label: 'All' },
  { value: 'bites', label: 'Gud Bites' },
  { value: 'powder', label: 'Powders' },
  { value: 'combos', label: 'Combos' },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = { sort };
    if (category !== 'all') params.category = category;
    if (search.trim()) params.search = search.trim();
    api
      .getProducts(params)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, sort, search]);

  return (
    <main className="page">
      <div className="page-intro">
        <h1>Shop all</h1>
        <p>Jaggery cubes, powders, and combos.</p>
      </div>

      <div className="shop-toolbar">
        <div className="chip-row" role="tablist" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c.value}
              type="button"
              className={category === c.value ? 'chip active' : 'chip'}
              onClick={() => setCategory(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="toolbar-controls">
          <input
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading products…</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
      {!loading && products.length === 0 && <p className="muted">No products found.</p>}
    </main>
  );
}
