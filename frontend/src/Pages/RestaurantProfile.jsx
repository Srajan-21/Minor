import React, { useState, useEffect } from 'react';
import RestaurantNavbar from '../Components/RestaurantNavbar';
import Footer from '../Components/Footer';
import { FaStore, FaMapMarkerAlt, FaClock, FaUtensils, FaSave, FaImage } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { supabase } from '../helper/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const RestaurantProfile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    cuisine: '',
    address: '',
    deliveryTime: '',
    rating: 0,
    description: '',
    image: ''
  });

  useEffect(() => {
    const fetchRestaurantProfile = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('restaurants')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error) {
          if (error.code === 'PGRST116') {
            // No profile found, maybe not linked yet or new restaurant
            toast('Please complete your restaurant profile');
          } else {
            console.error('Error fetching profile:', error);
            toast.error('Failed to load profile');
          }
        } else if (data) {
          setFormData({
            name: data.name || '',
            cuisine: data.cuisine || '',
            address: data.location || '',
            deliveryTime: data.delivery_time || '',
            rating: data.rating || 0,
            description: '', // Description is not in the current data source
            image: data.image_url || ''
          });
        }
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const updates = {
        user_id: user.id,
        name: formData.name,
        cuisine: formData.cuisine,
        location: formData.address,
        delivery_time: formData.deliveryTime,
        image_url: formData.image,
        // rating and description are not updated here for now or need columns
      };

      // Upsert: update if exists, insert if not (but we need an ID for insert if we want to match the format)
      // Since we are using RLS and user_id, we can try to update based on user_id or insert new.
      // However, the table has 'id' as PK (text). If we insert, we need to generate an ID.
      // For now, let's assume we are updating an existing linked restaurant.
      
      const { data: existing } = await supabase.from('restaurants').select('id').eq('user_id', user.id).single();

      let error;
      if (existing) {
        const { error: updateError } = await supabase
          .from('restaurants')
          .update(updates)
          .eq('user_id', user.id);
        error = updateError;
      } else {
        // Create new? We need a unique ID.
        // For now, let's generate a random one or use user ID?
        // The schema uses text ID.
        const newId = `R${Date.now()}`; // Simple ID generation
        const { error: insertError } = await supabase
          .from('restaurants')
          .insert([{ ...updates, id: newId, email: user.email }]);
        error = insertError;
      }

      if (error) throw error;
      toast.success('Restaurant profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <RestaurantNavbar />
      
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Header Image */}
          <div className="h-48 md:h-64 bg-gray-200 relative">
            <img 
              src={formData.image || 'https://via.placeholder.com/800x400?text=Restaurant+Image'} 
              alt="Restaurant Cover" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-6 md:p-8 text-white">
                <h1 className="text-3xl md:text-4xl font-bold">{formData.name || 'Restaurant Name'}</h1>
                <p className="text-gray-200 flex items-center gap-2 mt-2">
                  <FaMapMarkerAlt /> {formData.address || 'Location'}
                </p>
              </div>
            </div>
            <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors">
              <FaImage />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaStore className="text-orange-500" /> Restaurant Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaUtensils className="text-orange-500" /> Cuisine Type
                </label>
                <input
                  type="text"
                  name="cuisine"
                  value={formData.cuisine}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaClock className="text-orange-500" /> Delivery Time (approx)
                </label>
                <input
                  type="text"
                  name="deliveryTime"
                  value={formData.deliveryTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaImage className="text-orange-500" /> Image URL
                </label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-orange-500" /> Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                ></textarea>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaStore className="text-orange-500" /> Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                  placeholder="Add a description (optional)"
                ></textarea>
              </div>

            </div>

            <div className="mt-10 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <FaSave /> Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default RestaurantProfile;
