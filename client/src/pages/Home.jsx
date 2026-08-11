import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import ProductCard from '../components/ProductCard';

const useCases = [
  {
    title: 'Chai & coffee',
    copy: 'Drop a cube into your cup — no cutting, no mess.',
    image:
      'https://cdn.shopify.com/s/files/1/0601/8354/3963/files/MasalaChaiJaggeryPowderMockup1copy.jpg?v=1745773935',
  },
  {
    title: 'Kids snacking',
    copy: 'Measured bites that feel like a treat and stay natural.',
    image:
      'https://cdn.shopify.com/s/files/1/0601/8354/3963/files/5g_GB.jpg?v=1776763797',
  },
  {
    title: 'Daily cooking',
    copy: 'Superfine powder for sweets, dals, and everyday recipes.',
    image:
      'https://cdn.shopify.com/s/files/1/0601/8354/3963/files/Superfine.jpg?v=1776764837',
  },
  {
    title: 'Immunity rituals',
    copy: 'Ginger, turmeric, and spice blends for everyday wellness.',
    image:
      'https://cdn.shopify.com/s/files/1/0601/8354/3963/files/The_Wellness_Combo.png?v=1738577195',
  },
];

const reviews = [
  {
    name: 'Ananya M.',
    text: 'The Saunf bites melt quickly and taste exactly like real fennel — no synthetic aftertaste.',
  },
  {
    name: 'Rahul K.',
    text: 'Switched our tea sugar to 5g bites. Portion control finally feels effortless.',
  },
  {
    name: 'Priya S.',
    text: 'Desi Ghee Gud Bites are a festival favourite at home. Packaging is beautiful too.',
  },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.getProducts({ featured: 'true' }).then(setFeatured).catch(console.error);
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>Real jaggery. No sugar coating.</h1>
          <p className="lede">
            Curated organic jaggery bites, powders, and wellness combos — made to bring childhood sweetness back, without chemicals.
          </p>
          <div className="cta-row">
            <Link to="/shop" className="btn btn-primary">
              Shop bestsellers
            </Link>
            <Link to="/about" className="btn btn-ghost">
              Our story
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img
            src="https://cdn.shopify.com/s/files/1/0601/8354/3963/files/Assorted-Horizontal.jpg?v=1776763960"
            alt=""
          />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Most loved by customers</h2>
          <p>Handpicked flavours with the same purity promise — no artificial flavours, no processed sugar.</p>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        <div className="center-cta">
          <Link to="/shop" className="btn btn-secondary">
            View all products
          </Link>
        </div>
      </section>

      <section className="section use-cases">
        <div className="section-head">
          <h2>Use case categories</h2>
          <p>One natural sweetener, many everyday moments.</p>
        </div>
        <div className="use-grid">
          {useCases.map((item) => (
            <article key={item.title} className="use-card">
              <img src={item.image} alt={item.title} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section reviews-band">
        <div className="section-head">
          <h2>CRAVELO reviews</h2>
          <p>4.88 ★ from customers who swapped refined sugar for real gud.</p>
        </div>
        <div className="review-grid">
          {reviews.map((r) => (
            <blockquote key={r.name}>
              <p>“{r.text}”</p>
              <footer>{r.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="subscribe-band">
        <div>
          <h2>No more sugar coating.</h2>
          <p>Enjoy the real deal with CRAVELO.</p>
        </div>
        <Link to="/shop" className="btn btn-primary">
          Start shopping
        </Link>
      </section>
    </main>
  );
}
