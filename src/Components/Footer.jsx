import React from "react";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* column 1: Brand*/}
          <div className="footer-col">
            <h3>🛍️ ShopEasy</h3>
            <p>
              Your one-stop shop for all your needs. Discover amazing products and
              unbeatable deals with us!
            </p>
          </div>
          {/* column 2: Shop*/}
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </div>
          {/* column 3: Company*/}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Sign Up</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ShopEasy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
