import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function Product() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    api
      .getProduct(slug)
      .then((p) => {
        setProduct(p);
        setActiveImage(0);
      })
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <main className="page">
        <p>{error}</p>
        <Link to="/shop">Back to shop</Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page">
        <p className="muted">Loading…</p>
      </main>
    );
  }

  const save =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;

  return (
    <main className="page product-page">
      <div className="product-layout">
        <div className="gallery">
          <img
            className="gallery-main"
            src={product.images[activeImage]}
            alt={product.name}
          />
          <div className="thumbs">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === activeImage ? 'thumb active' : 'thumb'}
                onClick={() => setActiveImage(i)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-meta">
            {product.rating.toFixed(2)} ★ · {product.reviewCount} reviews
          </p>
          <div className="price-row large">
            <strong>{formatINR(product.price)}</strong>
            {save > 0 && (
              <>
                <s>{formatINR(product.compareAtPrice)}</s>
                <span className="save-inline">Save {formatINR(save)}</span>
              </>
            )}
          </div>
          <p className="lede">{product.description}</p>

          <ul className="badge-list">
            {product.badges?.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div className="buy-row">
            <label>
              Qty
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
            </label>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addItem(product, qty)}
            >
              Add to cart
            </button>
          </div>

          <div className="benefit-block">
            <h3>Why you’ll love it</h3>
            <ul>
              {product.benefits?.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
