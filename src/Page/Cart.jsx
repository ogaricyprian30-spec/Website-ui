import React, { useState } from "react";
import { Link } from "react-router";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Classic Watch",
      category: "Accessories",
      price: 49.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80",
    },
    {
      id: 2,
      name: "Running Shoes",
      category: "Footwear",
      price: 89.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80",
    },
    {
      id: 3,
      name: "Perfume Set",
      category: "Beauty",
      price: 45.0,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=100&q=80",
    },
  ]);

  const TAX_RATE = 0.08;

  const increase = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrease = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity - 1) }
          : item,
      ),
    );
  };

  const handleChange = (e, id) => {
    let value = Number(e.target.value);
    if (value < 0) value = 0;

    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: value } : item,
      ),
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  return (
    <main className="page">
      <div className="container">
        <h1 className="cart-heading">Your Cart ({itemCount} items)</h1>

        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.length === 0 ? (
              <p>
                Your cart is empty.{" "}
                <Link to="/products">Continue Shopping</Link>
              </p>
            ) : (
              cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <span className="cart-item-cat">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="qty-control">
                    <button
                      onClick={() => decrease(item.id)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleChange(e, item.id)}
                      className="qty-input"
                    />
                    <button
                      onClick={() => increase(item.id)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="remove-btn"
                  >
                    ✕ Remove
                  </button>
                </div>
              ))
            )}

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-text">Free</span>
            </div>
            <div className="summary-row">
              <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-full">
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;
