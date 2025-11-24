import React, { useState, useEffect } from 'react';
import RestaurantNavbar from '../Components/RestaurantNavbar';
import Footer from '../Components/Footer';
import { FaClock, FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { supabase } from '../helper/supabaseClient';
import { useAuth } from '../contexts/AuthContext';

const RestaurantDashboard = () => {
  const { user } = useAuth();
  const [restaurantName, setRestaurantName] = useState('Restaurant Owner');
  const [loading, setLoading] = useState(true);

  // Dummy data for orders
  const [upcomingOrders, setUpcomingOrders] = useState([
    { id: 'ORD-001', customer: 'John Doe', items: ['Butter Chicken', 'Naan'], total: 480, status: 'Pending', time: '10 mins ago' },
    { id: 'ORD-002', customer: 'Jane Smith', items: ['Veg Biryani', 'Raita'], total: 350, status: 'Confirmed', time: '15 mins ago' },
  ]);

  useEffect(() => {
    const fetchRestaurantName = async () => {
      if (!user) return;
      try {
        const { data, error } = await supabase
          .from('restaurants')
          .select('name')
          .eq('user_id', user.id)
          .single();
        
        if (data) {
          setRestaurantName(data.name);
        }
      } catch (error) {
        console.error('Error fetching restaurant name:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurantName();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <RestaurantNavbar />
      
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome back, {restaurantName}</h1>
          <p className="text-gray-500 mt-2">Here's what's happening in your restaurant today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Orders Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FaExclamationCircle className="text-orange-500" /> Upcoming Orders
              </h2>
              <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
                {upcomingOrders.length} New
              </span>
            </div>
            
            <div className="space-y-4">
              {upcomingOrders.map((order) => (
                <div 
                  key={order.id}
                  onClick={() => handleOrderClick(order)}
                  className="p-4 rounded-xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all cursor-pointer bg-gray-50 hover:bg-white"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">#{order.id}</h3>
                      <p className="text-sm text-gray-600">{order.customer}</p>
                    </div>
                    <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                      <FaClock /> {order.time}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <p className="text-sm text-gray-600 truncate max-w-[200px]">
                      {order.items.join(', ')}
                    </p>
                    <span className="font-bold text-orange-600">₹{order.total}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 bg-green-500 text-white py-1.5 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">
                      Accept
                    </button>
                    <button className="flex-1 bg-red-100 text-red-600 py-1.5 rounded-lg text-sm font-semibold hover:bg-red-200 transition-colors">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
              {upcomingOrders.length === 0 && (
                <p className="text-center text-gray-500 py-4">No new orders</p>
              )}
            </div>
          </div>

          {/* Ongoing Orders Section */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FaCheckCircle className="text-blue-500" /> Ongoing Orders
              </h2>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                {ongoingOrders.length} Active
              </span>
            </div>

            <div className="space-y-4">
              {ongoingOrders.map((order) => (
                <div 
                  key={order.id}
                  onClick={() => handleOrderClick(order)}
                  className="p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer bg-gray-50 hover:bg-white"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">#{order.id}</h3>
                      <p className="text-sm text-gray-600">{order.customer}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                      order.status === 'Preparing' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <p className="text-sm text-gray-600 truncate max-w-[200px]">
                      {order.items.join(', ')}
                    </p>
                    <span className="font-bold text-gray-800">₹{order.total}</span>
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: order.status === 'Preparing' ? '50%' : '80%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
              {ongoingOrders.length === 0 && (
                <p className="text-center text-gray-500 py-4">No active orders</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Popup */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fadeIn">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Order Details</h3>
              <button onClick={closePopup} className="text-gray-400 hover:text-gray-600">
                <FaTimes size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Order ID</span>
                <span className="font-bold text-gray-800">#{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Customer</span>
                <span className="font-medium text-gray-800">{selectedOrder.customer}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Status</span>
                <span className="px-2 py-1 bg-gray-100 rounded text-sm font-medium">{selectedOrder.status}</span>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-gray-500 mb-2">Items</p>
                <ul className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <li key={index} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item}</span>
                      <span className="text-gray-400">x1</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-800">Total Amount</span>
                <span className="text-xl font-bold text-orange-600">₹{selectedOrder.total}</span>
              </div>
            </div>

            <div className="p-4 bg-gray-50 flex gap-3">
              <button onClick={closePopup} className="flex-1 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                Close
              </button>
              <button className="flex-1 py-2.5 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200">
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default RestaurantDashboard;
