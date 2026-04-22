import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Clothes from './pages/Clothes'
import About from './pages/About'
import ProductDetail from './pages/ProductDetail'
import Payment from './pages/Payment'
function App() {
  return (
    <div>
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/signin" element={<Signin />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/clothes/:category" element={<Clothes />} />
  <Route path="/about" element={<About />} />
  <Route path="/product/:id" element={<ProductDetail />} />
  <Route path="/payment" element={<Payment />} />
</Routes>
      {/* ✅ Footer added here (shows on all pages) */}
      <Footer />
    </div>
  )
}

export default App