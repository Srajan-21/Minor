import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Ensure you import your data and components
import restaurants from '../data/restaurants.js'; 
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import BackButton from '../Components/BackButton';

const Search = () => {
  const location = useLocation();
  
  // Mock cart state
  const cartState = { totalItems: 0 }; 

  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Get unique cuisines
  const uniqueCuisines = useMemo(() => {
    return ['All', ...new Set(restaurants.flatMap(r => r.cuisine.split(', ').map(c => c.trim())))];
  }, []);

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants]; 

    // 1. Search Filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(restaurant => {
        if (restaurant.name.toLowerCase().includes(term)) return true;
        return restaurant.menu.some(item => 
          item.name.toLowerCase().includes(term) || 
          (item.description && item.description.toLowerCase().includes(term))
        );
      });
    }

    // 2. Cuisine Filter
    if (cuisineFilter !== 'All') {
      result = result.filter(r => r.cuisine.includes(cuisineFilter));
    }

    // 3. Price Range Filter
    if (priceRange !== 'All') {
      const priceValue = parseInt(priceRange.replace('₹', ''));
      result = result.filter(r => {
        if (!r.menu || r.menu.length === 0) return false;
        const avgPrice = r.menu.reduce((acc, item) => acc + item.price, 0) / r.menu.length;
        
        if (priceRange === '₹100+') return avgPrice >= 100;
        return avgPrice <= priceValue;
      });
    }

    // 4. Sorting Logic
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
      result.sort((a, b) => getTimeInMinutes(a.delivery_time) - getTimeInMinutes(b.delivery_time));
    } else if (sortBy === 'price-low' || sortBy === 'price-high') {
      const getAvgPrice = (r) => {
         if (!r.menu || r.menu.length === 0) return 0;
         return r.menu.reduce((acc, item) => acc + item.price, 0) / r.menu.length;
      };
      
      result.sort((a, b) => {
        return sortBy === 'price-low' 
          ? getAvgPrice(a) - getAvgPrice(b) 
          : getAvgPrice(b) - getAvgPrice(a);
      });
    }

    return result;
  }, [searchTerm, cuisineFilter, priceRange, sortBy]);

  useEffect(() => {
    if (location.state?.autoSearch) {
      setSearchTerm(location.state.autoSearch);
    }
  }, [location.state]);

  return (
    <div className="pt-10 min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <BackButton />
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center max-w-7xl mx-auto px-6 py-16 gap-8">
        <h1 className="text-5xl md:text-6xl font-black leading-tight text-gray-800 mb-6 tracking-tight text-center">
          Find Your <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Perfect Meal</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed font-normal text-center">
          Search for restaurants or dishes. Discover new flavors and order with ease.
        </p>

        <div className="w-full max-w-3xl">
          {/* CHANGED: Removed any potential amber colors here */}
          <input
            type="text"
            placeholder="Search for restaurants or food items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-orange-300 focus:border-red-500 focus:outline-none text-gray-800 placeholder-gray-500 text-lg shadow-md bg-white/80 backdrop-blur-sm transition-all"
          />
        </div>

        {/* Filters */}
        <div className="w-full max-w-5xl mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            className="px-4 py-2 border rounded-full focus:ring-2 focus:ring-orange-300 bg-white/80 backdrop-blur-sm text-gray-800"
          >
            {uniqueCuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine === 'All' ? 'All Cuisines' : cuisine}</option>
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
      <section className="py-12 bg-gray-100/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center relative inline-block w-full">
            {searchTerm ? `Search Results for "${searchTerm}"` : 'All Restaurants'}
            {/* CHANGED: Ensure gradient uses red/orange, not amber */}
            <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
          </h2>

          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredRestaurants.map((restaurant) => (
                <Link
                  to={`/restaurant/${restaurant.id}`}
                  key={restaurant.id}
                  className="block group"
                >
                  <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform group-hover:-translate-y-1 border border-gray-100">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={restaurant.image_url}
                        alt={restaurant.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-gray-700 shadow-sm">
                        {restaurant.delivery_time}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800 line-clamp-1 flex-1">
                          {restaurant.name}
                        </h3>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center">
                          {restaurant.rating} ★
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3 line-clamp-1">
                        {restaurant.cuisine}
                      </p>
                      <div className="flex items-center text-gray-400 text-xs mt-3 border-t pt-3">
                         <span className="line-clamp-1">📍 {restaurant.location}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 opacity-60">
                <div className="text-6xl mb-4">🍽️</div>
                <p className="text-xl text-gray-500 font-medium">No restaurants found.</p>
                <p className="text-gray-400">Try changing your filters or search term.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Search;