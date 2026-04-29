import React, { useState } from 'react'
import { Link, NavLink } from 'react-router'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          🛍️ shopeEasy
        </Link>
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/products" onClick={closeMenu}>Products</NavLink></li>
          <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
          <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
        </ul>
        <div className="nav-right">
          <NavLink to="/login" className="nav-login" onClick={closeMenu}>Login</NavLink>
          <NavLink to="/cart" className="nav-cart" onClick={closeMenu}>🛒 cart(3)</NavLink>
          <button className="hamburger" onClick={toggleMenu}>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
