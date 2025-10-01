import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductPage from './pages/Products';
import ProductDetails from './components/Product/ProductDetails';
import Wish from './pages/Wishlist'
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import OrderPage from './pages/Order';
import OrderSuccess from './components/Order/OrderSuccess';
import OrderCancel from './components/Order/OrderCancel'; 
import { Toaster } from 'react-hot-toast';
function App() {
  return (
    <Router>
       <Toaster position="bottom-center" reverseOrder={false} />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/wishlist" element={<Wish />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/order/success" element={<OrderSuccess />} />
        <Route path="/order/cancel" element={<OrderCancel />} />
        <Route path="*" element={<h2>404 Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;