import React, { useState } from 'react'
import { Link } from 'react-router'

function Checkout() {
  const [isOrdered, setIsOrdered] = useState(false);

  const handlePlaceOrder = () => {
    setIsOrdered(true);
  };

  if (isOrdered) {
    return (
      <main className="page">
        <div className="container">
          <div className="success-screen">
            <div className="success-checkmark">✅</div>
            <h1>Order Placed Successfully!</h1>
            <p>Thank you! Your order <strong>#SW-00123</strong> is confirmed.</p>
            <p>A confirmation email has been sent to your inbox.</p>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="container">
        <h1 className="checkout-heading">Checkout</h1>

        <div className="checkout-layout">
          {/* ===== SHIPPING FORM ===== */}
          <div className="checkout-form-box">
            <h2>Shipping Information</h2>

            {/* Name row */}
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" placeholder="John" />
              </div>
              <div className="form-field">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" placeholder="Doe" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" />
            </div>

            <div className="form-field">
              <label htmlFor="address">Street Address</label>
              <input type="text" id="address" placeholder="123 Main Street, Apt 4B" />
            </div>

            {/* City + ZIP row */}
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="city">City</label>
                <input type="text" id="city" placeholder="New York" />
              </div>
              <div className="form-field">
                <label htmlFor="zip">ZIP Code</label>
                <input type="text" id="zip" placeholder="10001" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="country">Country</label>
              <select id="country">
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
              </select>
            </div>

            <button
              className="btn btn-primary btn-full place-btn"
              onClick={handlePlaceOrder}
            >
              Place Order — $199.78
            </button>

            <p className="secure-note">🔒 Your payment is encrypted and secure</p>
          </div>

          {/* ===== ORDER SUMMARY PANEL ===== */}
          <aside className="checkout-summary">
            <h2>Your Order</h2>

            <div className="co-item">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&q=80" alt="Watch" />
              <div><p>Classic Watch</p><span>Qty: 1</span></div>
              <strong>$49.99</strong>
            </div>

            <div className="co-item">
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&q=80" alt="Shoes" />
              <div><p>Running Shoes</p><span>Qty: 1</span></div>
              <strong>$89.99</strong>
            </div>

            <div className="co-item">
              <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=80&q=80" alt="Perfume" />
              <div><p>Perfume Set</p><span>Qty: 2</span></div>
              <strong>$90.00</strong>
            </div>

            <div className="co-totals">
              <div className="summary-row"><span>Subtotal</span><span>$184.98</span></div>
              <div className="summary-row"><span>Shipping</span><span className="free-text">Free</span></div>
              <div className="summary-row"><span>Tax (8%)</span><span>$14.80</span></div>
              <div className="summary-total"><span>Total</span><span>$199.78</span></div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Checkout
