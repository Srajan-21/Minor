import React, { useState } from 'react';
import { useCart } from '../Components/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import Navbar from '../Components/Navbar';
import BackButton from '../Components/BackButton';

const CartPage = () => {
  const { state, dispatch } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const handleRemove = (item) => {
    dispatch({ type: 'REMOVE_ITEM', payload: item });
  };

  const handleAdd = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const handleDelete = (item) => {
    dispatch({ type: 'DELETE_ITEM', payload: item });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (state.totalItems === 0) return;
    if (!address.trim()) {
      alert('Please enter your delivery address.');
      return;
    }

    // In a real app, you would send the order to the backend here.
    // For now, we just clear the cart and navigate to success page.
    dispatch({ type: 'CLEAR_CART' });
    navigate('/order-success');
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen pt-10 px-4 flex flex-col items-center justify-center">
        <Navbar />
        <div className="w-full max-w-7xl mx-auto px-6 mt-4">
          <BackButton />
        </div>
        <div className="flex flex-col items-center justify-center flex-grow">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Looks like you haven't added any delicious food yet.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Start Ordering
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-10 pb-12 px-4">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 mt-4 mb-8">
        <BackButton />
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="md:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-4 flex items-center gap-4 animate-fadeIn"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.restaurant}</p>
                  <p className="text-orange-600 font-bold mt-1">₹{item.price * item.quantity}</p>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => handleRemove(item)}
                      className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="w-8 text-center font-semibold text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => handleAdd(item)}
                      className="p-2 text-gray-600 hover:text-green-500 transition-colors"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>
                  <button
                    onClick={() => handleDelete(item)}
                    className="text-red-400 hover:text-red-600 text-sm flex items-center transition-colors"
                  >
                    <FaTrash size={12} className="mr-1" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Section */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4 border-b border-gray-100 pb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span>{state.totalItems}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800">
                  <span>Total Amount</span>
                  <span>₹{state.totalPrice}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    id="address"
                    rows="3"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="Enter your full address..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <input
                      type="radio"
                      id="cod"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-orange-500 focus:ring-orange-500"
                    />
                    <label htmlFor="cod" className="text-gray-700 font-medium cursor-pointer">
                      Cash on Delivery
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                >
                  Place Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;