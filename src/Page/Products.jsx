import React, { useState, useMemo } from "react";
import PageHeader from "../Components/PageHeader";
import ProductCard from "../Components/ProductCard";

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [sortBy, setSortBy] = useState("name");

  const allProducts = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
      name: "Classic Watch",
      price: 49.99,
      category: "Accessories",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      name: "Running Shoes",
      price: 89.99,
      category: "Footwear",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      name: "Wireless Headphones",
      price: 129.99,
      category: "Electronics",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&q=80",
      name: "Leather Bag",
      price: 69.99,
      category: "Accessories",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80",
      name: "Perfume Set",
      price: 90.0,
      category: "Beauty",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&q=80",
      name: "Minimalist Chair",
      price: 150.0,
      category: "Home & Living",
    },
  ];

  const categories = ["all", ...new Set(allProducts.map((p) => p.category))];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setPriceRange([0, 200]);
    setSortBy("name");
  };

  return (
    <main className="page">
      <PageHeader
        title="Our Products"
        subtitle="Browse our collection of high-quality items"
      />
      <div className="container">
        {/* Filters Section */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            marginTop: "2rem",
            flexWrap: "wrap",
            alignItems: "center",
            padding: "1.5rem",
            backgroundColor: "#f9f9f9",
            borderRadius: "8px",
            marginBottom: "2rem",
          }}
        >
          {/* Search */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Search
            </label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "0.95rem",
              }}
            />
          </div>

          {/* Category Filter */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "0.95rem",
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Price: ${priceRange[0]} - ${priceRange[1]}
            </label>
            <input
              type="range"
              min="0"
              max="200"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], parseInt(e.target.value)])
              }
              style={{ width: "100%" }}
            />
          </div>

          {/* Sort By */}
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "0.95rem",
              }}
            >
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          <button
            onClick={handleClearFilters}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#f0f0f0",
              border: "1px solid #ddd",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "500",
              marginTop: "1.5rem",
            }}
          >
            Clear Filters
          </button>
        </div>

        {/* Results Count */}
        <p
          style={{ marginBottom: "1.5rem", color: "#666", fontSize: "0.95rem" }}
        >
          Showing {filteredProducts.length} of {allProducts.length} products
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="four-col-grid" style={{ marginTop: "2rem" }}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "3rem",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
              marginTop: "2rem",
            }}
          >
            <p style={{ fontSize: "1.1rem", color: "#666" }}>
              No products found matching your filters.
            </p>
            <button
              onClick={handleClearFilters}
              style={{
                marginTop: "1rem",
                padding: "0.75rem 1.5rem",
                backgroundColor: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "0.95rem",
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Products;
