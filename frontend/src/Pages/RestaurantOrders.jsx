import React from 'react';
import RestaurantNavbar from '../Components/RestaurantNavbar';
import Footer from '../Components/Footer';

const RestaurantOrders = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <RestaurantNavbar />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Order History</h1>
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
          <p className="text-gray-500 text-lg">Order history features coming soon...</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default RestaurantOrders;
