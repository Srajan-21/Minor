import React, { useState, useEffect } from 'react';
import RestaurantNavbar from '../Components/RestaurantNavbar';
import Footer from '../Components/Footer';
import { supabase } from '../helper/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const RestaurantMenu = () => {
  const { user } = useAuth();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      if (!user) return;
      try {
        const { data, error } = await supabase
          .from('restaurants')
          .select('menu')
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error('Error fetching menu:', error);
        } else if (data && data.menu) {
          setMenu(data.menu);
        }
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <RestaurantNavbar />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Menu Management</h1>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition-colors">
            <FaPlus /> Add Item
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto"></div>
          </div>
        ) : menu.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
            <p className="text-gray-500 text-lg">No menu items found. Add some items to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map((item, index) => (
              <div key={item.id || index} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${item.is_veg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.is_veg ? 'VEG' : 'NON-VEG'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-orange-600">₹{item.price}</span>
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors">
                        <FaEdit />
                      </button>
                      <button className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default RestaurantMenu;
