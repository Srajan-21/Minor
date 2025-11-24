import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../helper/supabaseClient';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import toast from 'react-hot-toast';
import { FaUser, FaPhone, FaEnvelope, FaCalendar, FaMapMarkerAlt, FaVenusMars, FaSave, FaHistory } from 'react-icons/fa';

const UserProfile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    gender: '',
    dob: '',
    address: '',
  });

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      
      // Fetch data from 'users' table
      const { data, error } = await supabase
        .from('users')
        .select('name, email, phone, gender, dob, address, Order_History')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setFormData({
          name: data.name || user.user_metadata?.name || '',
          email: data.email || user.email || '',
          phone: data.phone || '',
          gender: data.gender || '',
          dob: data.dob || '',
          address: data.address || '',
        });
        // Handle Order_History safely
        if (data.Order_History && Array.isArray(data.Order_History)) {
          setOrderHistory(data.Order_History);
        }
      } else {
        // Fallback if no profile exists
        setFormData({
          name: user.user_metadata?.name || '',
          email: user.email || '',
          phone: '',
          gender: '',
          dob: '',
          address: '',
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Don't show toast on load error to avoid annoyance if it's just a missing profile
    } finally {
      setLoading(false);
    }
  };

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
      // 1. Update Supabase Auth if email or name changed
      const authUpdates = {};
      if (formData.email !== user.email) authUpdates.email = formData.email;
      if (formData.name !== user.user_metadata?.name) authUpdates.data = { name: formData.name };

      if (Object.keys(authUpdates).length > 0) {
        const { error: authError } = await supabase.auth.updateUser(authUpdates);
        if (authError) throw authError;
        if (authUpdates.email) {
          toast.success('Check your new email for a confirmation link!');
        }
      }

      // 2. Update 'users' table
      const updates = {
        id: user.id,
        name: formData.name,
        email: formData.email, // Sync email to table
        phone: formData.phone,
        gender: formData.gender,
        dob: formData.dob,
        address: formData.address,
        // We don't update Order_History here, it should be updated by order logic
      };

      const { error } = await supabase
        .from('users')
        .upsert(updates);

      if (error) throw error;

      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(`Failed to update profile: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 font-sans">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-orange-500 text-4xl font-bold shadow-lg border-4 border-white/30">
                {formData.name ? formData.name.charAt(0).toUpperCase() : <FaUser />}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">{formData.name || 'User Profile'}</h1>
                <p className="text-orange-100 flex items-center justify-center md:justify-start gap-2 mt-1">
                  <FaEnvelope className="text-sm" /> {formData.email || user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaUser className="text-orange-500" /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaPhone className="text-orange-500" /> Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaEnvelope className="text-orange-500" /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Enter your email"
                />
                <p className="text-xs text-gray-400 ml-1">Changing email requires confirmation.</p>
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaVenusMars className="text-orange-500" /> Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white appearance-none"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <FaCalendar className="text-orange-500" /> Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Address */}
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
                  placeholder="Enter your full address"
                ></textarea>
              </div>

            </div>

            {/* Save Button */}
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

          {/* Order History Section (Read Only) */}
          {orderHistory.length > 0 && (
            <div className="px-8 md:px-12 pb-12 border-t border-gray-100 pt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FaHistory className="text-orange-500" /> Order History
              </h3>
              <div className="space-y-4">
                {orderHistory.map((order, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-800">{order.restaurant_name || 'Restaurant'}</p>
                        <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">
                        {order.status || 'Delivered'}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      <p>Items: {order.items?.length || 0}</p>
                      <p className="font-semibold mt-1">Total: ₹{order.total || 0}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default UserProfile;
