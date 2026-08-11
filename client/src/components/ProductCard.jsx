import { Link } from 'react-router-dom';
import { formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const save =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-media">
        <img src={product.images?.[0]} alt={product.name} loading="lazy" />
        {save > 0 && <span className="save-tag">Save {formatINR(save)}</span>}
      </Link>
      <div className="product-body">
        <p className="product-meta">
          {product.rating.toFixed(2)} ★ · {product.reviewCount} reviews
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="price-row">
          <strong>{formatINR(product.price)}</strong>
          {save > 0 && <s>{formatINR(product.compareAtPrice)}</s>}
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => addItem(product)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
