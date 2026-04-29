import React, { useState } from "react";
import { Link } from "react-router";

function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState("silver");
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const productImages = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=150&q=80",
    "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=150&q=80",
  ];

  const product = {
    id: 1,
    name: "Classic Watch",
    category: "Accessories",
    price: 49.99,
    rating: 4,
    reviews: 48,
    description:
      "A timeless watch with a clean minimalist face and genuine leather strap. Perfect for both casual and formal occasions. Water-resistant up to 30 meters. Available in silver and gold case options with adjustable strap length.",
    inStock: true,
    variants: ["silver", "gold"],
  };

  const handleImageClick = (index) => {
    setSelectedImage(index);
  };

  const handleQuantityChange = (e) => {
    let value = parseInt(e.target.value);
    if (value < 1) value = 1;
    setQuantity(value);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAddToCart = () => {
    console.log("Added to cart:", {
      productId: product.id,
      name: product.name,
      quantity: quantity,
      variant: selectedVariant,
      price: product.price,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <main className="page">
      <div className="container">
        <p className="breadcrumb">
          <Link to="/">Home</Link>
          {" > "}
          <Link to="/products">Products</Link>
          {" > "}
          <span>{product.name}</span>
        </p>

        <div className="pd-layout">
          <div className="pd-images">
            <div className="pd-main-img">
              <img src={productImages[selectedImage]} alt={product.name} />
            </div>
            <div className="pd-thumbs">
              {productImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`View ${index + 1}`}
                  className={`thumb ${selectedImage === index ? "active" : ""}`}
                  onClick={() => handleImageClick(index)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>
          </div>

          <div className="pd-info">
            <span className="pd-badge">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="pd-rating">
              {"★".repeat(product.rating)}
              {"☆".repeat(5 - product.rating)}{" "}
              <span>({product.reviews} reviews)</span>
            </p>
            <p className="pd-price">${product.price.toFixed(2)}</p>
            <p className="pd-desc">{product.description}</p>
            <p className="pd-stock">✅ In Stock — Ships within 24 hours</p>

            <div style={{ marginBottom: "1rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontWeight: "500",
                }}
              >
                Case Color:{" "}
                <span style={{ textTransform: "capitalize" }}>
                  {selectedVariant}
                </span>
              </label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    style={{
                      padding: "0.5rem 1rem",
                      border:
                        selectedVariant === variant
                          ? "2px solid #667eea"
                          : "1px solid #ccc",
                      borderRadius: "4px",
                      cursor: "pointer",
                      backgroundColor:
                        selectedVariant === variant ? "#f0f0ff" : "white",
                      textTransform: "capitalize",
                      fontWeight: selectedVariant === variant ? "600" : "400",
                    }}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                marginBottom: "1rem",
                display: "flex",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              <label style={{ fontWeight: "500" }}>Quantity:</label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  width: "fit-content",
                }}
              >
                <button
                  onClick={decreaseQuantity}
                  style={{
                    padding: "0.5rem 0.75rem",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={handleQuantityChange}
                  style={{ width: "60px", border: "none", textAlign: "center" }}
                />
                <button
                  onClick={increaseQuantity}
                  style={{
                    padding: "0.5rem 0.75rem",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <button
                onClick={handleAddToCart}
                className="btn btn-primary pd-btn"
                style={{ flex: 1 }}
              >
                {addedToCart ? "✓ Added to Cart!" : "🛒 Add to Cart"}
              </button>
              <button
                onClick={handleToggleFavorite}
                style={{
                  padding: "0.75rem 1.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  backgroundColor: isFavorite ? "#ffe0e0" : "white",
                }}
              >
                {isFavorite ? "❤️" : "🤍"}
              </button>
            </div>

            <div className="pd-trust">
              <span>🚚 Free shipping over $50</span>
              <span>🔄 30-day returns</span>
              <span>🔒 Secure checkout</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
