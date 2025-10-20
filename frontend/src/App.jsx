import { Routes, Route } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import './index.css';

import { useState } from 'react';
import Navbar from './pages/Navbar';
import Sidebar from './pages/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import CartPage from './pages/CartPage';
import Auth from './pages/Auth';
import PrivateRoute from './pages/PrivateRoute';

function App() {
  const [cart, setCart] = useState([]); 

  return (
    <>
      <Navbar cart={cart} /> 
      <Sidebar /> 
      
      <div className="p-3 content-container">
        <Routes>
          <Route 
            path="/" 
            element={
              <PrivateRoute>
                <Home toast={toast} cart={cart} setCart={setCart} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/about" 
            element={
              <PrivateRoute>
                <About />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/contact" 
            element={
              <PrivateRoute>
                <Contact />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <PrivateRoute>
                <CartPage toast={toast} cart={cart} setCart={setCart} />
              </PrivateRoute>
            } 
          />
          <Route path="/auth" element={<Auth toast={toast} />} />
        </Routes>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;
