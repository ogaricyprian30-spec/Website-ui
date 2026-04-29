import React from "react";
import { Link } from "react-router";

function HeroSection() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>Shop the Latest Trends</h1>
            <p>
              Discover thousands of products at unbeatable prices. Free shipping on
              orders over $50. Easy 30-day returns.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Shop Now
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <strong>8,000+</strong>
                <span>Products</span>
              </div>
              <div className="stat">
                <strong>Free</strong>
                <span>Shipping $50+</span>
              </div>
              <div className="stat">
                <strong>30-Day</strong>
                <span>Returns</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80"
              alt="Shopping bags"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;


