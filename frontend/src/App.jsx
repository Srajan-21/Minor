import { Routes, Route, useNavigate, Router } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import './App.css';
import { useEffect, useState } from 'react';
import Login from './Pages/Login.jsx';
import Signup from './Pages/Signup.jsx';
import VerifyOtp from './Pages/VerifyOtp.jsx';
import SplashScreen from './Pages/SplashScreen.jsx';

import Preferences from './Pages/Preferences.jsx';
import Search from './Pages/Search.jsx';

import RestaurantDetail from './Pages/RestaurantDetail.jsx';
import CartPage from './Pages/CartPage.jsx';
import OrderSuccess from './Pages/OrderSuccess.jsx';
import { CartProvider } from './Components/CartContext.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';

import { Toaster } from 'react-hot-toast';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      // navigate('/');  // Remove this line to prevent redirect to home page after splash
    }, 3000); // 3 seconds splash screen
    return () => clearTimeout(timer);
  }, [navigate]);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-center" reverseOrder={false} />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />


            <Route path="/preferences" element={<Preferences />} />
            <Route path="/search" element={<Search />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order-success" element={<OrderSuccess />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </>
  );
}

export default App;
