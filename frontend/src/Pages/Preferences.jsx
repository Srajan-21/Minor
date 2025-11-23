// src/pages/Preferences.jsx
import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import restaurants from '../data/restaurants'; // 👈 Import your restaurant data
import { useCart } from '../Components/CartContext'; // 👈 For Add to Cart

const Preferences = () => {
  // const navigate = useNavigate();
  const { dispatch } = useCart(); // 👈 For adding to cart from suggestions
  const [visibleSections, setVisibleSections] = useState([]);
  const [preferences, setPreferences] = useState({
    vegetarian: false,
    nonVegetarian: false,
    vegan: false,
    lactoseIntolerant: false,
    other: ''
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [suggestedItems, setSuggestedItems] = useState([]); // 👈 New state for food suggestions
  const [showSuggestions, setShowSuggestions] = useState(false);

  const sectionRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => [...new Set([...prev, entry.target.id])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      sectionRefs.forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    setSuccessMessage('Preferences saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleCheckboxChange = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleOtherChange = (e) => {
    setPreferences(prev => ({ ...prev, other: e.target.value }));
  };

  // 🔥 NEW: Suggest Food Items Based on Preferences
  const handleSuggestFood = () => {
    // Save preferences first
    localStorage.setItem('userPreferences', JSON.stringify(preferences));

    // Collect allowed and disallowed tags
    let allowedTags = [];
    let disallowedTags = [];

    if (preferences.vegetarian && !preferences.nonVegetarian) {
      allowedTags.push('veg');
      disallowedTags.push('non-veg');
    }

    if (preferences.nonVegetarian && !preferences.vegetarian) {
      allowedTags.push('non-veg');
      disallowedTags.push('veg');
    }

    if (preferences.vegetarian && preferences.nonVegetarian) {
      // Both allowed — no restriction
    }

    if (preferences.vegan) {
      allowedTags.push('veg');
      disallowedTags.push('non-veg', 'dairy');
    }

    if (preferences.lactoseIntolerant) {
      disallowedTags.push('dairy');
    }

    // Parse "other" field for custom tags (e.g., "gluten-free", "nut-free")
    if (preferences.other) {
      const customTags = preferences.other.toLowerCase().split(',').map(t => t.trim());
      disallowedTags.push(...customTags.filter(tag => tag.includes('no ') || tag.includes('free')));
      // You can enhance this logic later
    }

    // Flatten all menu items with restaurant info
    const allItems = [];

    restaurants.forEach(restaurant => {
      Object.values(restaurant.menu).forEach(category => {
        category.forEach(item => {
          if (typeof item === 'string') {
            // Handle legacy string items (shouldn't happen after upgrade)
            allItems.push({
              name: item,
              tags: [],
              restaurantName: restaurant.name,
              restaurantId: restaurant.id,
              price: parseInt(restaurant.price.replace('₹', '')) || 0
            });
          } else {
            // Handle tagged object items
            allItems.push({
              ...item,
              restaurantName: restaurant.name,
              restaurantId: restaurant.id,
              price: parseInt(restaurant.price.replace('₹', '')) || 0
            });
          }
        });
      });
    });

    // Filter items
    const filteredItems = allItems.filter(item => {
      // If has disallowed tag → reject
      if (disallowedTags.some(tag => item.tags?.includes(tag))) return false;

      // If allowedTags is empty → accept all (unless disallowed blocked it)
      if (allowedTags.length === 0) return true;

      // Must include at least one allowed tag
      return allowedTags.some(tag => item.tags?.includes(tag));
    });

    setSuggestedItems(filteredItems);
    setShowSuggestions(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleAddToCart = (item) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: `${item.restaurantId}-${item.name.replace(/\s+/g, '-')}`,
        name: item.name,
        restaurant: item.restaurantName,
        price: item.price,
        image: restaurants.find(r => r.id === item.restaurantId)?.img || ''
      }
    });
    alert(`${item.name} added to cart!`);
  };

  const isSectionVisible = (id) => visibleSections.includes(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 pt-10">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={sectionRefs[0]}
        id="hero"
        className={`flex items-center justify-center max-w-7xl mx-auto px-16 py-24 gap-16 transition-all duration-800 ease-in ${
          isSectionVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="text-center">
          <h1 className="text-6xl font-black leading-tight text-gray-800 mb-6 tracking-tight">
            Customize Your <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Preferences</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto leading-relaxed font-normal">
            Set your dietary preferences, favorite cuisines, and delivery options to get the best recommendations tailored just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleSave}
              className="px-7 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden transform"
            >
              Save Preferences
            </button>
            <button
              onClick={handleSuggestFood}
              className="px-7 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden transform"
            >
              🍽️ Suggest Food for Me
            </button>
          </div>
          {successMessage && (
            <p className="mt-4 text-green-500 font-medium">{successMessage}</p>
          )}
        </div>
      </section>

      {/* Dietary Preferences Section */}
      <section className="py-24 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          Dietary Preferences
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="max-w-2xl mx-auto px-8">
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 shadow-lg border border-white/50">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={preferences.vegetarian}
                    onChange={() => handleCheckboxChange('vegetarian')}
                    className="w-5 h-5 text-red-500 focus:ring-red-500"
                  />
                  <span className="text-gray-700 font-semibold">Vegetarian</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={preferences.nonVegetarian}
                    onChange={() => handleCheckboxChange('nonVegetarian')}
                    className="w-5 h-5 text-red-500 focus:ring-red-500"
                  />
                  <span className="text-gray-700 font-semibold">Non-Vegetarian</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={preferences.vegan}
                    onChange={() => handleCheckboxChange('vegan')}
                    className="w-5 h-5 text-red-500 focus:ring-red-500"
                  />
                  <span className="text-gray-700 font-semibold">Vegan</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={preferences.lactoseIntolerant}
                    onChange={() => handleCheckboxChange('lactoseIntolerant')}
                    className="w-5 h-5 text-red-500 focus:ring-red-500"
                  />
                  <span className="text-gray-700 font-semibold">Lactose Intolerant</span>
                </label>
              </div>
              <div>
                <label htmlFor="other" className="block text-gray-700 font-semibold mb-2">
                  Other Personal Restrictions
                </label>
                <input
                  type="text"
                  id="other"
                  value={preferences.other}
                  onChange={handleOtherChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white/80 backdrop-blur-sm"
                  placeholder="e.g., gluten-free, nut-free, no onion garlic"
                />
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 💡 SUGGESTED FOOD ITEMS SECTION */}
      {showSuggestions && (
        <section className="py-20 bg-white/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center relative inline-block">
              🎯 Recommended For You
              <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></span>
            </h2>

            {suggestedItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {suggestedItems.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-white/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                  >
                    <h3 className="font-bold text-gray-800 mb-2 line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">by {item.restaurantName}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {item.tags && item.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className={`text-xs px-2 py-1 rounded-full capitalize ${
                            tag === 'veg' ? 'bg-green-100 text-green-800' :
                            tag === 'non-veg' ? 'bg-red-100 text-red-800' :
                            tag === 'vegan' ? 'bg-lime-100 text-lime-800' :
                            'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-red-500">₹{item.price}</span>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold py-1.5 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm hover:shadow"
                      >
                        Add +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600 mb-4">No food items match your preferences.</p>
                <p className="text-gray-500">Try adjusting your filters.</p>
              </div>
            )}

            <div className="text-center mt-10">
              <button
                onClick={() => setShowSuggestions(false)}
                className="text-blue-500 hover:underline font-medium"
              >
                ← Back to Preferences
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-r from-red-500 to-orange-500 text-center relative overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10">
          Tailor TasteMate to You
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleSave}
            className="px-12 py-4 bg-white text-red-500 font-bold text-xl rounded-full shadow-xl hover:shadow-2xl hover:scale-107 hover:-translate-y-1 transition-all duration-300 relative z-10"
          >
            💾 Save Preferences
          </button>
          <button
            onClick={handleSuggestFood}
            className="px-12 py-4 bg-white/90 backdrop-blur-sm text-green-600 font-bold text-xl rounded-full shadow-xl hover:shadow-2xl hover:scale-107 hover:-translate-y-1 transition-all duration-300 relative z-10 border border-green-300"
          >
            🎯 Get Food Suggestions
          </button>
        </div>
        {successMessage && (
          <p className="text-green-200 mt-4 text-lg font-semibold">{successMessage}</p>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Preferences;