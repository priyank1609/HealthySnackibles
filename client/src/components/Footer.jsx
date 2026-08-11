import { Link } from 'react-router-dom';
import { MailIcon, MapPinIcon, PhoneIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-logo-col">
          <img
            src="/cravelo-logo.png"
            alt="CRAVELO"
            className="footer-logo"
            width="2048"
            height="1364"
            decoding="async"
          />
        </div>

        <div className="footer-contact-col">
          <p className="footer-company">Shree Shyam Food Enterprise</p>
          <ul className="footer-contact-list">
            <li>
              <MapPinIcon />
              <p>
                Address: B69/A1, Block B, Extn 1, Times Appartment, Shalimar Garden, Ghaziabad, UP,
                201005
              </p>
            </li>
            <li>
              <PhoneIcon />
              <div>
                <span>Phone :</span>
                <p className="footer-phones">
                  <a href="tel:+919625787180">9625787180</a>
                  <span aria-hidden="true">,</span>
                  <a href="tel:+917011796901">7011796901</a>
                  <span aria-hidden="true">,</span>
                  <a href="tel:+918800833950">8800833950</a>
                </p>
              </div>
            </li>
            <li>
              <MailIcon />
              <div>
                <span>Mail address :</span>
                <a href="mailto:shreeshyamfoodenterprise2414@gmail.com">
                  shreeshyamfoodenterprise2414@gmail.com
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="footer-nav-col">
          <h4>Explore</h4>
          <Link to="/shop">Shop all</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-nav-col">
          <h4>Promises</h4>
          <p>No artificial flavours</p>
          <p>No processed sugar</p>
          <p>No chemicals</p>
        </div>

        <div className="footer-nav-col">
          <h4>Account</h4>
          <Link to="/signin">Sign in</Link>
          <Link to="/signup">Sign up</Link>
          <Link to="/account">My account</Link>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} CRAVELO. All rights reserved.</p>
    </footer>
  );
}
