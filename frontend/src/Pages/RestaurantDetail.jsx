// src/pages/RestaurantDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../Components/CartContext';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import restaurants from '../data/restaurants';
import toast from 'react-hot-toast';
import { FaStar, FaMapMarkerAlt, FaClock, FaPlus, FaMinus } from 'react-icons/fa';
import BackButton from '../Components/BackButton';

const RestaurantDetail = () => {
  const { id } = useParams();
  const { state: cartState, dispatch } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      const found = restaurants.find((r) => r.id === id);
      setRestaurant(found);
      setLoading(false);
    }, 500);
  }, [id]);

  const getCartItem = (item) => {
    const itemId = `${restaurant.id}-${item.name.replace(/\s+/g, '-')}`;
    return cartState.items.find(cartItem => cartItem.id === itemId);
  };

  const handleAddToCart = (item) => {
    // Check for restaurant conflict
    if (cartState.restaurantId && cartState.restaurantId !== restaurant.id) {
      toast.error('You can only order from one restaurant at a time. Please clear your cart first.', {
        style: {
          border: '1px solid #ef4444',
          padding: '16px',
          color: '#ef4444',
        },
        iconTheme: {
          primary: '#ef4444',
          secondary: '#FFFAEE',
        },
      });
      return;
    }

    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: `${restaurant.id}-${item.name.replace(/\s+/g, '-')}`,
        name: item.name,
        restaurant: restaurant.name,
        restaurantId: restaurant.id,
        price: item.price,
        image: restaurant.image_url 
      }
    });
    toast.success(`${item.name} added to cart!`);
  };

  const handleRemoveFromCart = (item) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: {
        id: `${restaurant.id}-${item.name.replace(/\s+/g, '-')}`,
        price: item.price
      }
    });
    toast.success(`${item.name} quantity updated`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Restaurant Not Found</h2>
        <Link to="/search" className="text-orange-600 hover:underline text-lg">
          ← Back to Search
        </Link>
      </div>
    );
  }

  // Group menu items by category
  const menuByCategory = restaurant.menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen pt-10 font-sans">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <BackButton />
      </div>

      {/* Restaurant Header */}
      <div className="relative h-96 w-full overflow-hidden mt-4">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover filter brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight drop-shadow-lg">{restaurant.name}</h1>
          <p className="text-2xl font-light mb-6 opacity-90">{restaurant.cuisine}</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-base font-semibold bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 shadow-xl">
            <span className="flex items-center gap-2"><FaStar className="text-yellow-400" /> {restaurant.rating} Rating</span>
            <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-red-400" /> {restaurant.location}</span>
            <span className="flex items-center gap-2"><FaClock className="text-green-400" /> {restaurant.delivery_time}</span>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-center mb-12">
           <h2 className="text-4xl font-bold text-gray-800 border-b-4 border-orange-500 pb-2 inline-block">
            Menu
          </h2>
        </div>

        {Object.keys(menuByCategory).length > 0 ? (
          Object.entries(menuByCategory).map(([category, items]) => (
            <div key={category} className="mb-16">
              <h3 className="text-3xl font-bold text-gray-700 mb-8 flex items-center">
                <span className="w-2 h-10 bg-gradient-to-b from-orange-400 to-red-500 mr-4 rounded-full"></span>
                {category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
                {items.map((item) => {
                  const cartItem = getCartItem(item);
                  const quantity = cartItem ? cartItem.quantity : 0;

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group hover:-translate-y-1"
                    >
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-2xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{item.name}</h4>
                          <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider ${item.is_veg ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                            {item.is_veg ? 'VEG' : 'NON-VEG'}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{item.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                           {item.ingredients.slice(0, 3).map((ing, i) => (
                             <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{ing}</span>
                           ))}
                           {item.ingredients.length > 3 && <span className="text-xs text-gray-400 self-center">+{item.ingredients.length - 3} more</span>}
                        </div>

                        <div className="text-xs text-gray-400 font-medium">
                          {item.nutrition.calories} kcal
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
                        <span className="text-2xl font-bold text-gray-900">₹{item.price}</span>
                        
                        {quantity > 0 ? (
                          <div className="flex items-center bg-orange-50 rounded-full border border-orange-200 overflow-hidden shadow-sm">
                            <button 
                              onClick={() => handleRemoveFromCart(item)}
                              className="px-4 py-2 text-orange-600 hover:bg-orange-100 transition-colors focus:outline-none"
                            >
                              <FaMinus size={12} />
                            </button>
                            <span className="px-2 font-bold text-orange-700 min-w-[20px] text-center">{quantity}</span>
                            <button 
                              onClick={() => handleAddToCart(item)}
                              className="px-4 py-2 text-orange-600 hover:bg-orange-100 transition-colors focus:outline-none"
                            >
                              <FaPlus size={12} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(item)}
                            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-2.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
                          >
                            Add <FaPlus size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xl font-medium">No menu items available at the moment.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default RestaurantDetail;