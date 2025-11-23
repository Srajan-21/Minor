// src/pages/RestaurantDetail.jsx
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../Components/CartContext';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import restaurants from '../data/restaurants';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const restaurant = restaurants.find(r => r.id === parseInt(id));

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-200">
        <h2 className="text-2xl font-bold text-red-500">Restaurant Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-white/80 backdrop-blur-sm text-red-500 font-semibold py-2 px-6 rounded-full border border-red-300 hover:bg-red-50 transition"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  const handleAddToCart = (itemName, category) => {
    const itemPrice = parseInt(restaurant.price.replace('₹', ''));
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: `${restaurant.id}-${category}-${itemName.replace(/\s+/g, '-')}`,
        name: itemName,
        restaurant: restaurant.name,
        price: itemPrice,
        image: restaurant.img
      }
    });

    alert(`${itemName} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 pt-10">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden border border-white/50">
          <img
            src={restaurant.img}
            alt={restaurant.name}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
                  {restaurant.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">{restaurant.cuisine}</p>
                <div className="flex flex-wrap items-center gap-6 text-gray-500 mb-4">
                  <span className="flex items-center">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    {restaurant.rating}
                  </span>
                  <span>⏱️ {restaurant.time}</span>
                  <span>💰 {restaurant.price}</span>
                </div>
                <p className="text-gray-700 flex items-start">
                  📍 <span className="ml-2">{restaurant.address}</span>
                </p>
              </div>
              <Link
                to="/"
                className="mt-4 md:mt-0 bg-white/80 backdrop-blur-sm text-gray-800 font-semibold py-2 px-6 rounded-full border border-orange-300 hover:bg-orange-50 transition"
              >
                ← All Restaurants
              </Link>
            </div>

            {/* Menu */}
            <div className="mt-10">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 relative inline-block">
                🍽️ Menu
                <span className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
              </h2>

              {Object.entries(restaurant.menu).map(([category, items]) => (
                <div key={category} className="mb-8">
                  <h3 className="text-2xl font-semibold text-gray-700 capitalize mb-4">
                    {category}
                  </h3>
                  {items.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {items.map((item, index) => (
                        <li
                          key={index}
                          className="bg-white/60 backdrop-blur-sm p-4 rounded-lg text-gray-800 font-medium shadow-sm border border-white/40 flex justify-between items-center group hover:shadow-md transition"
                        >
                          <span>{item}</span>
                          <button
                            onClick={() => handleAddToCart(item, category)}
                            className="ml-4 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white text-sm font-bold py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow"
                          >
                            Add +
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 italic">No items available in this category.</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-200">
              <button
                onClick={() => navigate(-1)}
                className="inline-block bg-white/80 backdrop-blur-sm text-gray-800 font-bold py-3 px-6 rounded-full border border-gray-300 hover:bg-gray-100 transition-colors duration-300"
              >
                ← Go Back
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RestaurantDetail;