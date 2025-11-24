import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast'; // Ensure you have installed react-hot-toast
import Navbar from '../Components/Navbar'; 
import Footer from '../Components/Footer'; 
import BackButton from '../Components/BackButton'; 
import restaurants from '../data/restaurants.js'; // Adjust path to your data file
// import { useCart } from '../context/CartContext'; // UNCOMMENT if you have context

const Preferences = () => {
  // --- CONTEXT (MOCKED) ---
  // const { cartState, dispatch } = useCart(); // UNCOMMENT THIS IF YOU HAVE CONTEXT
  
  // MOCK for now if you don't have context running yet:
  const cartState = { restaurantId: null };
  const dispatch = (action) => console.log("Dispatching:", action);

  // --- STATE ---
  const [preferences, setPreferences] = useState({
    vegetarian: false,
    nonVegetarian: false,
    vegan: false,
    lactoseIntolerant: false,
    other: ''
  });

  const [successMessage, setSuccessMessage] = useState('');
  const [suggestedItems, setSuggestedItems] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [visibleSections, setVisibleSections] = useState([]);

  const heroRef = useRef(null);

  // --- EFFECTS ---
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

    const currentHeroRef = heroRef.current;
    if (currentHeroRef) observer.observe(currentHeroRef);

    return () => {
      if (currentHeroRef) observer.unobserve(currentHeroRef);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  // --- HANDLERS ---
  const handleSave = () => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    setSuccessMessage('Preferences saved successfully!');
    toast.success('Preferences saved!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleCheckboxChange = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleOtherChange = (e) => {
    setPreferences(prev => ({ ...prev, other: e.target.value }));
  };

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

    if (preferences.vegan) {
      allowedTags.push('veg');
      disallowedTags.push('non-veg', 'dairy', 'cheese', 'milk', 'cream', 'paneer', 'yogurt', 'butter', 'ghee');
    }

    if (preferences.lactoseIntolerant) {
      disallowedTags.push('dairy', 'cheese', 'milk', 'cream', 'paneer', 'yogurt', 'butter', 'ghee', 'lassi');
    }

    // Parse "other" field
    if (preferences.other) {
      const customTags = preferences.other.toLowerCase().split(',').map(t => t.trim());
      disallowedTags.push(...customTags);
    }

    // Flatten all menu items
    const allItems = [];

    restaurants.forEach(restaurant => {
      if (Array.isArray(restaurant.menu)) {
        restaurant.menu.forEach(item => {
           // Create searchable string
           const itemSearchString = `${item.name} ${item.description} ${item.ingredients?.join(' ')}`.toLowerCase();
           
           allItems.push({
              ...item,
              restaurantName: restaurant.name,
              restaurantId: restaurant.id,
              price: typeof item.price === 'number' ? item.price : parseInt(item.price.toString().replace(/[^0-9]/g, '')) || 0,
              is_veg: item.is_veg,
              searchString: itemSearchString
           });
        });
      }
    });

    // Filter items
    const filteredItems = allItems.filter(item => {
      // 1. Check disallowed tags against searchString
      const hasDisallowed = disallowedTags.some(tag => item.searchString.includes(tag));
      if (hasDisallowed) return false;

      // 2. Strict Veg Check
      if (allowedTags.includes('veg') && !item.is_veg) return false;
      
      // 3. Strict Non-Veg Check
      if (allowedTags.includes('non-veg') && item.is_veg) return false;

      return true;
    });

    setSuggestedItems(filteredItems.slice(0, 12)); // Limit to top 12 suggestions
    setShowSuggestions(true);
    
    // Scroll to results
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'smooth' });
    }, 100);
  };

  const handleAddToCart = (item) => {
    if (cartState.restaurantId && cartState.restaurantId !== item.restaurantId) {
       toast.error('You can only order from one restaurant at a time.');
       return;
    }

    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: `${item.restaurantId}-${item.name.replace(/\s+/g, '-')}`,
        name: item.name,
        restaurant: item.restaurantName,
        restaurantId: item.restaurantId,
        price: item.price,
        image: restaurants.find(r => r.id === item.restaurantId)?.image_url || ''
      }
    });
    toast.success(`${item.name} added to cart!`);
  };

  const isSectionVisible = (id) => visibleSections.includes(id);

  return (
    <div className="pt-10 min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <BackButton />
      </div>

      {/* Hero Section */}
      <section
        ref={heroRef}
        id="hero"
        className={`flex flex-col items-center justify-center max-w-7xl mx-auto px-6 py-16 gap-8 transition-all duration-800 ease-in ${
          isSectionVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-black leading-tight text-gray-800 mb-6 tracking-tight">
            Customize Your <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Preferences</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto leading-relaxed font-normal">
            Set your dietary preferences, favorite cuisines, and delivery options to get the best recommendations tailored just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              Save Preferences
            </button>
            <button
              onClick={handleSuggestFood}
              className="px-8 py-3 bg-white border-2 border-green-500 text-green-600 font-bold rounded-full shadow-md hover:bg-green-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              🍽️ Suggest Food for Me
            </button>
          </div>
          {successMessage && (
            <p className="mt-4 text-green-600 font-bold bg-green-100 px-4 py-2 rounded-lg inline-block">{successMessage}</p>
          )}
        </div>
      </section>

      {/* Dietary Preferences Form */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Dietary Restrictions</h2>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Checkbox Items */}
                <label className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-red-300 cursor-pointer transition-colors bg-gray-50">
                  <input
                    type="checkbox"
                    checked={preferences.vegetarian}
                    onChange={() => handleCheckboxChange('vegetarian')}
                    className="w-6 h-6 text-red-500 focus:ring-red-500 rounded border-gray-300"
                  />
                  <span className="ml-3 text-lg font-semibold text-gray-700">Vegetarian</span>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-red-300 cursor-pointer transition-colors bg-gray-50">
                  <input
                    type="checkbox"
                    checked={preferences.nonVegetarian}
                    onChange={() => handleCheckboxChange('nonVegetarian')}
                    className="w-6 h-6 text-red-500 focus:ring-red-500 rounded border-gray-300"
                  />
                  <span className="ml-3 text-lg font-semibold text-gray-700">Non-Vegetarian</span>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-red-300 cursor-pointer transition-colors bg-gray-50">
                  <input
                    type="checkbox"
                    checked={preferences.vegan}
                    onChange={() => handleCheckboxChange('vegan')}
                    className="w-6 h-6 text-red-500 focus:ring-red-500 rounded border-gray-300"
                  />
                  <span className="ml-3 text-lg font-semibold text-gray-700">Vegan</span>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-red-300 cursor-pointer transition-colors bg-gray-50">
                  <input
                    type="checkbox"
                    checked={preferences.lactoseIntolerant}
                    onChange={() => handleCheckboxChange('lactoseIntolerant')}
                    className="w-6 h-6 text-red-500 focus:ring-red-500 rounded border-gray-300"
                  />
                  <span className="ml-3 text-lg font-semibold text-gray-700">Lactose Intolerant</span>
                </label>
              </div>

              {/* Other Input */}
              <div>
                <label htmlFor="other" className="block text-gray-700 font-bold mb-2 text-lg">
                  Other Restrictions / Allergies
                </label>
                <input
                  type="text"
                  id="other"
                  value={preferences.other}
                  onChange={handleOtherChange}
                  className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50 text-gray-800 placeholder-gray-400"
                  placeholder="e.g., gluten-free, nut allergy, no onion garlic..."
                />
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 💡 SUGGESTED FOOD ITEMS SECTION */}
      {showSuggestions && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">🎯 Recommended For You</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full"></div>
            </div>

            {suggestedItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {suggestedItems.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{item.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded font-bold ${item.is_veg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {item.is_veg ? 'VEG' : 'NON-VEG'}
                        </span>
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-4">by <span className="font-semibold text-gray-700">{item.restaurantName}</span></p>
                    
                    {/* Ingredients Tags */}
                    <div className="flex flex-wrap gap-1 mb-4 h-12 overflow-hidden">
                      {item.ingredients && item.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {ing}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="font-bold text-xl text-gray-800">₹{item.price}</span>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-bold py-2 px-4 rounded-full shadow hover:shadow-lg active:scale-95 transition-transform"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-3xl">
                <div className="text-6xl mb-4">🥗</div>
                <p className="text-xl text-gray-600 font-medium mb-2">No exact matches found.</p>
                <p className="text-gray-500">Try relaxing your filters or checking different restaurants.</p>
              </div>
            )}

            <div className="text-center mt-12">
              <button
                onClick={() => setShowSuggestions(false)}
                className="text-gray-500 hover:text-red-500 hover:underline font-medium transition-colors"
              >
                Close Suggestions
              </button>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Preferences;