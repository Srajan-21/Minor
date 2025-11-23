// src/pages/CartPage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../Components/CartContext';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const CartPage = () => {
  const { state, dispatch } = useCart();
  const navigate = useNavigate();

  const handleRemove = (item) => {
    dispatch({ type: 'REMOVE_ITEM', payload: item });
  };

  const handleCheckout = () => {
    if (state.totalItems === 0) return;
    alert(`Checkout successful! Total: ₹${state.totalPrice}`);
    dispatch({ type: 'CLEAR_CART' });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 pt-10">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center relative inline-block">
          🛒 Your Cart
          <span className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
        </h1>

        {state.items.length === 0 ? (
          <div className="text-center py-16 bg-white/70 backdrop-blur-md rounded-3xl border border-white/50 p-10 shadow-lg">
            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
            <Link
              to="/"
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition"
            >
              Browse Restaurants
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {state.items.map((item, index) => (
                <div key={index} className="bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-md border border-white/50 flex justify-between items-center hover:shadow-lg transition">
                  <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-gray-600">From {item.restaurant}</p>
                    <p className="font-semibold text-red-500">₹{item.price} × {item.quantity}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleRemove(item)}
                      className="bg-white/80 text-red-500 hover:text-red-700 font-bold py-1 px-3 rounded-full border border-red-300 hover:bg-red-50 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/50">
              <div className="flex justify-between text-xl font-bold mb-4">
                <span>Total Items: {state.totalItems}</span>
                <span>₹{state.totalPrice}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition"
              >
                ✅ Checkout Now
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;