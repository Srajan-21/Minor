// src/pages/Search.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../Components/CartContext';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import restaurants from '../data/restaurants';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const uniqueCuisines = [...new Set(restaurants.flatMap(r => r.cuisine.split(', ').map(c => c.trim())))];

  const filteredRestaurants = useMemo(() => {
    let result = restaurants;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(restaurant => {
        if (restaurant.name.toLowerCase().includes(term)) return true;
        const allMenuItems = Object.values(restaurant.menu).flat();
return allMenuItems.some(item =>
  typeof item === 'string'
    ? item.toLowerCase().includes(term)
    : item.name.toLowerCase().includes(term) || item.tags.includes(term)
);
      });
    }

    if (cuisineFilter !== 'All') {
      result = result.filter(r => r.cuisine.includes(cuisineFilter));
    }

    if (priceRange !== 'All') {
      const priceValue = parseInt(priceRange.replace('₹', ''));
      result = result.filter(r => {
        const restPrice = parseInt(r.price.replace('₹', ''));
        if (priceRange === '₹100+') return restPrice >= 100;
        return restPrice <= priceValue;
      });
    }

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'delivery') {
      const getTimeInMinutes = (timeStr) => {
        const match = timeStr.match(/(\d+)-?(\d*)\s*mins?/);
        if (!match) return 999;
        const min = parseInt(match[1]);
        const max = match[2] ? parseInt(match[2]) : min;
        return (min + max) / 2;
      };
      result.sort((a, b) => getTimeInMinutes(a.time) - getTimeInMinutes(b.time));
    } else if (sortBy === 'price-low') {
      result.sort((a, b) => parseInt(a.price.replace('₹', '')) - parseInt(b.price.replace('₹', '')));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => parseInt(b.price.replace('₹', '')) - parseInt(a.price.replace('₹', '')));
    }

    return result;
  }, [searchTerm, cuisineFilter, priceRange, sortBy]);

  const { state: cartState } = useCart();

 
const location = useLocation();

useEffect(() => {
  if (location.state?.autoSearch) {
    setSearchTerm(location.state.autoSearch);
  }
}, [location.state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 pt-10">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center max-w-7xl mx-auto px-6 py-16 gap-8">
        <h1 className="text-5xl md:text-6xl font-black leading-tight text-gray-800 mb-6 tracking-tight text-center">
          Find Your <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Perfect Meal</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed font-normal text-center">
          Search for restaurants or dishes. Discover new flavors and order with ease.
        </p>

        <div className="w-full max-w-3xl">
          <input
            type="text"
            placeholder="Search for restaurants or food items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-orange-300 focus:border-red-500 focus:outline-none text-gray-800 placeholder-gray-500 text-lg shadow-md bg-white/80 backdrop-blur-sm"
          />
        </div>

        {/* Filters & Sort */}
        <div className="w-full max-w-5xl mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            className="px-4 py-2 border rounded-full focus:ring-2 focus:ring-orange-300 bg-white/80 backdrop-blur-sm text-gray-800"
          >
            <option value="All">All Cuisines</option>
            {uniqueCuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2 border rounded-full focus:ring-2 focus:ring-orange-300 bg-white/80 backdrop-blur-sm text-gray-800"
          >
            <option value="All">All Prices</option>
            <option value="₹50">Under ₹50</option>
            <option value="₹100">Under ₹100</option>
            <option value="₹100+">₹100+</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-full focus:ring-2 focus:ring-orange-300 bg-white/80 backdrop-blur-sm text-gray-800"
          >
            <option value="default">Sort By</option>
            <option value="rating">⭐ Highest Rated</option>
            <option value="delivery">⏱️ Fastest Delivery</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💰 Price: High to Low</option>
          </select>

          <div className="flex items-center justify-center">
            <Link
              to="/cart"
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold py-2 px-6 rounded-full flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>🛒 Cart</span>
              {cartState.totalItems > 0 && (
                <span className="bg-white text-red-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                  {cartState.totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center relative inline-block">
            {searchTerm ? `Search Results for "${searchTerm}"` : 'All Restaurants'}
            <span className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
          </h2>

          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredRestaurants.map((restaurant) => (
                <Link
                  to={`/restaurant/${restaurant.id}`}
                  key={restaurant.id}
                  className="block"
                >
                  <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 hover:scale-[1.02] border border-white/50">
                    <div className="relative">
                      <img
                        src={restaurant.img}
                        alt={restaurant.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                        {restaurant.price}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
                        {restaurant.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                        {restaurant.cuisine}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                        <span>⭐ {restaurant.rating}</span>
                        <span>{restaurant.time}</span>
                      </div>
                      <p className="text-gray-500 text-xs line-clamp-1">📍 {restaurant.address}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 text-lg py-12">No restaurants found matching your search.</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Search;