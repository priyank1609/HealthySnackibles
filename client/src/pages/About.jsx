export default function About() {
  return (
    <main className="page about-page">
      <div className="page-intro">
        <p className="eyebrow">Our story</p>
        <h1>CRAVELO</h1>
        <p className="lede">
          We aspire to shift everyday sweetness from sulphur-bleached white sugar to pure, chemical-free jaggery —
          in convenient bites and powders that actually fit modern kitchens.
        </p>
      </div>

      <div className="story-grid">
        <img
          src="https://cdn.shopify.com/s/files/1/0601/8354/3963/files/IMG_0034.jpg?v=1776763960"
          alt="Natural jaggery cubes"
        />
        <div>
          <h2>Why jaggery, again?</h2>
          <p>
            Jaggery is healthy, tastes great, and can replace sugar in baking, sweets, and beverages. Yet most homes
            still reach for refined sugar because traditional gud is messy and hard to portion.
          </p>
          <p>
            CRAVELO brings pre-measured cubes and free-flowing powders so urban homes can use jaggery every day.
          </p>
          <ul className="badge-list">
            <li>Organically grown sugarcane</li>
            <li>Chemical-free process</li>
            <li>No artificial flavours</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
