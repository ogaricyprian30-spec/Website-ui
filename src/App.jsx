import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Navbar from './Components/Navbar'
import Home from './Page/Home'
import Footer from './Components/Footer'
import Products from './Page/Products'
import About from './Page/About'
import Contact from './Page/Contact'
import ProductDetails from './Page/ProductDetails'
import Cart from './Page/Cart'
import Checkout from './Page/Checkout';
import Login from './Page/Login'
import Signup from './Page/Signup'
import NotFound from './Page/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/*React Router */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
