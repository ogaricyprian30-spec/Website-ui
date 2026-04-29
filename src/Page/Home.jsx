import React, { useState } from "react";
import { Link } from "react-router";
import HeroSection from "../Components/HeroSection";
import ProductCard from "../Components/ProductCard";
import CategoryCard from "../Components/CategoryCard";

function Home() {
  const [featuredProducts] = useState([
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
      name: "Classic Watch",
      price: 49,
      category: "Accessories",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      name: "Running Shoes",
      price: 89,
      category: "Footwear",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      name: "Wireless Headphones",
      price: 70,
      category: "Electronics",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&q=80",
      name: "Leather Bag",
      price: 69,
      category: "Accessories",
    },
  ]);

  const [categories] = useState([
    { id: 1, icon: "💻", name: "Electronics", count: 48 },
    { id: 2, icon: "👗", name: "Fashion", count: 124 },
    { id: 3, icon: "👟", name: "Footwear", count: 67 },
    { id: 4, icon: "⌚", name: "Accessories", count: 89 },
    { id: 5, icon: "✨", name: "Beauty", count: 56 },
    { id: 6, icon: "🏠", name: "Home & Living", count: 73 },
  ]);

  const [features] = useState([
    {
      id: 1,
      icon: "🚚",
      title: "Free Shipping",
      description: "On all orders over $50. Delivered fast to your door.",
    },
    {
      id: 2,
      icon: "🔄",
      title: "Easy Returns",
      description: "30-day return policy with no questions asked.",
    },
    {
      id: 3,
      icon: "🔒",
      title: "Secure Payment",
      description: "Your card info is always encrypted and safe.",
    },
    {
      id: 4,
      icon: "💬",
      title: "24/7 Support",
      description: "Our team is available any time to help you out.",
    },
  ]);

  return (
    <main>
      <HeroSection />

      <div className="container">
        <section className="home-section">
          <div className="section-top">
            <h2>Featured Products</h2>
            <Link to="/products" className="view-all-link">
              View All →
            </Link>
          </div>

          <div className="four-col-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
        </section>

        <section className="home-section">
          <div className="section-top">
            <h2>Shop by Category</h2>
          </div>

          {/* 3-column category grid (wraps to 2 on mobile) */}
          <div className="three-col-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                icon={category.icon}
                name={category.name}
                count={category.count}
              />
            ))}
          </div>
        </section>

        <section className="home-section">
          <div className="section-top">
            <h2>Why Choose ShopEasy</h2>
          </div>

          <div className="four-col-grid">
            {features.map((feature) => (
              <div key={feature.id} className="feature-card">
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
