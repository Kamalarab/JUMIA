import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Globe, Globe2, Share2, MessageCircle } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col">
            <div className="footer__brand">
              <span className="footer__logo">T</span>
              <span className="footer__logo-text">Tech360</span>
            </div>
            <p className="footer__desc">
              Your premium destination for the latest electronics, gadgets, and tech accessories. 
              We bring the future to your doorstep.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook"><Globe size={20} /></a>
              <a href="#" className="footer__social-link" aria-label="Twitter"><Globe2 size={20} /></a>
              <a href="#" className="footer__social-link" aria-label="Instagram"><Share2 size={20} /></a>
              <a href="#" className="footer__social-link" aria-label="Youtube"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Shop</h4>
            <ul className="footer__links">
              <li><Link to="/products?category=phones">Phones</Link></li>
              <li><Link to="/products?category=laptops">Laptops</Link></li>
              <li><Link to="/products?category=gaming">Gaming</Link></li>
              <li><Link to="/products?category=tvs">TVs</Link></li>
              <li><Link to="/products?category=audio">Audio</Link></li>
              <li><Link to="/products?category=accessories">Accessories</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Customer Service</h4>
            <ul className="footer__links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns & Exchanges</Link></li>
              <li><Link to="/warranty">Warranty</Link></li>
              <li><Link to="/support">Support</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Company</h4>
            <ul className="footer__links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/press">Press</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Contact</h4>
            <ul className="footer__contact">
              <li><MapPin size={16} /> Kidgrove Kilimani</li>
              <li><Phone size={16} /> +254 757981166</li>
              <li><Mail size={16} /> kamalarabx@gmail.com</li>
            </ul>
            <div className="footer__payment">
              <span>We Accept</span>
              <div className="footer__payment-icons">
                <span className="footer__payment-icon">M-Pesa</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Tech360. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
