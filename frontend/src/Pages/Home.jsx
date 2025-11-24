import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../Components/Footer'
import Navbar from '../Components/Navbar';
import restaurants from '../data/restaurants';

const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);

  const sectionRefs = [
    useRef(null), // Hero
    useRef(null), // How It Works
    useRef(null), // Cuisines
    useRef(null), // Restaurants
    useRef(null), // Items
    useRef(null), // Features
    useRef(null), // Testimonials
    useRef(null), // CTA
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

  const isSectionVisible = (id) => visibleSections.includes(id);

  // Get a list of all items for the "Must-Try" section
  const allItems = restaurants.flatMap(r => r.menu.map(item => ({ ...item, restaurantName: r.name, restaurantId: r.id })));
  const featuredItems = allItems.slice(0, 8); // Just take the first 8 for now

  return (
    <div className="pt-10 bg-gray-50">

      <Navbar />
      {/* Hero Section */}
      <section
        ref={sectionRefs[0]}
        id="hero"
        className={`flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 md:px-16 py-12 md:py-24 gap-10 md:gap-16 transition-all duration-800 ease-in ${
          isSectionVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-black leading-tight text-gray-800 mb-6 tracking-tight">
            Discover. Crave. <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Order.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed font-normal">
            TasteMate brings your favorite meals to your doorstep — fast, fresh, and delicious.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button onClick={() => document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden transform">
              Explore Restaurants
            </button>
            <button className="px-8 py-4 bg-white text-gray-800 font-bold rounded-full border-2 border-gray-200 hover:border-orange-500 hover:text-orange-500 transition-all duration-300">
              How It Works
            </button>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-orange-100 to-red-50 rounded-full blur-3xl -z-10 opacity-60"></div>
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
            alt="Delicious food"
            className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl transition-all duration-600 ease-out hover:scale-105 hover:rotate-1 hover:shadow-3xl"
          />
        </div>
      </section>

      {/* How It Works */}
      <section
        ref={sectionRefs[1]}
        id="how-it-works"
        className={`py-20 bg-white text-center transition-all duration-800 ease-in ${
          isSectionVisible('how-it-works') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          How TasteMate Works
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-8 mt-8">
          {[
            { number: 1, title: 'Choose Cuisine', desc: 'Browse top restaurants or search by dish, cuisine, or dietary need.' },
            { number: 2, title: 'Add to Cart', desc: 'Customize your meal, add extras, and checkout securely in seconds.' },
            { number: 3, title: 'Track & Enjoy', desc: 'Live order tracking. Get it hot at your door — or we’ll make it right.' },
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 text-center shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-400"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-red-100 to-orange-100 text-orange-600 text-2xl font-bold rounded-full mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Cuisines */}
      <section
        ref={sectionRefs[2]}
        id="cuisines"
        className={`py-20 text-center transition-all duration-800 ease-in ${
          isSectionVisible('cuisines') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          What's on your mind?
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="flex overflow-x-auto pb-8 gap-6 max-w-7xl mx-auto px-8 no-scrollbar">
          {[
            { name: 'Italian', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgTsduv_ImC_ZCHmwhuov-1X4BnSnvm4v8sg&s' },
            { name: 'Indian', img: 'https://res.cloudinary.com/hz3gmuqw6/image/upload/c_fill,q_auto,w_750/f_auto/tk-traditional-indian-foods-to-taste-in-2022-phpEXAXNS' },
            { name: 'Japanese', img: 'https://byfood.b-cdn.net/api/public/assets/58418/content?optimizer=image' },
            { name: 'Mexican', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvGyaM4KOL_t5plHULCfJosab3iT3dYr04Cw&s' },
            { name: 'Chinese', img: 'https://images.chinahighlights.com/allpicture/2021/10/4f5389889721479893902306_cut_800x500_61.jpg' },
            { name: 'Burgers', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=60' },
          ].map((cuisine, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-40 md:w-48 flex flex-col items-center group cursor-pointer"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-md mb-4 border-4 border-white group-hover:border-orange-500 transition-all duration-300">
                <img
                  src={cuisine.img}
                  alt={cuisine.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 group-hover:text-orange-600 transition-colors">{cuisine.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Top Restaurants Section */}
      <section
        ref={sectionRefs[3]}
        id="restaurants"
        className={`py-20 bg-white transition-all duration-800 ease-in ${
          isSectionVisible('restaurants') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
            Top Restaurants in New Delhi
            <span className="absolute bottom-[-10px] left-0 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {restaurants.map((restaurant) => (
              <Link to={`/restaurant/${restaurant.id}`} key={restaurant.id} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={restaurant.image_url}
                      alt={restaurant.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-gray-700 shadow-sm">
                      {restaurant.delivery_time}
                    </div>
                    {/* Gradient overlay */}
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white font-bold text-xl drop-shadow-md">
                      {/* Optional: Discount text if available */}
                      {/* 50% OFF up to 100 */}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors line-clamp-1">{restaurant.name}</h3>
                      <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded-md text-sm font-bold shadow-sm">
                        {restaurant.rating} <span className="ml-1 text-xs">★</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-1">{restaurant.cuisine}</p>
                    <div className="flex items-center text-gray-400 text-xs mt-auto">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      <span className="line-clamp-1">{restaurant.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Must-Try Items Section */}
      <section
        ref={sectionRefs[4]}
        id="items"
        className={`py-20 bg-gray-50 transition-all duration-800 ease-in ${
          isSectionVisible('items') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
            Must-Try Items
            <span className="absolute bottom-[-10px] left-0 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex gap-4 items-center">
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  {/* Placeholder for item image since we don't have item images in data, using a generic food icon or the restaurant image */}
                  <div className="w-full h-full bg-orange-100 flex items-center justify-center text-3xl">
                    {item.is_veg ? '🥦' : '🍗'}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className={`w-4 h-4 border-2 ${item.is_veg ? 'border-green-500' : 'border-red-500'} flex items-center justify-center p-0.5 rounded-sm mb-1`}>
                      <div className={`w-full h-full rounded-full ${item.is_veg ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-800 text-sm line-clamp-2 mb-1">{item.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">{item.restaurantName}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">₹{item.price}</span>
                    <Link to={`/restaurant/${item.restaurantId}`} className="text-xs font-bold text-orange-500 uppercase border border-orange-500 px-3 py-1 rounded hover:bg-orange-50 transition-colors">
                      ADD
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={sectionRefs[5]}
        id="features"
        className={`py-20 text-center transition-all duration-800 ease-in ${
          isSectionVisible('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          Why Choose TasteMate?
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto px-8">
          {[
            { icon: '⚡', title: 'Lightning Fast Delivery', desc: 'Get your food in under 30 minutes or it’s on us.' },
            { icon: '🌟', title: 'Top-Rated Restaurants', desc: 'Handpicked partners serving the best cuisines in town.' },
            { icon: '💳', title: 'Easy & Secure Payments', desc: 'Pay via card, UPI, wallet — all encrypted and safe.' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-10 text-center shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-3 transition-all duration-400"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section
        ref={sectionRefs[6]}
        id="testimonials"
        className={`py-20 bg-white text-center transition-all duration-800 ease-in ${
          isSectionVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          Loved by Foodies
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-8 mt-8">
          {[
            {
              name: "Priya S.",
              text: "Best biryani I’ve ordered online! Arrived piping hot and on time.",
              rating: 5,
            },
            {
              name: "Rohan K.",
              text: "UI is so smooth, ordering feels like a breeze. 10/10 recommend!",
              rating: 5,
            },
            {
              name: "Ananya M.",
              text: "Love the vegan filter. Finally, guilt-free late-night snacks!",
              rating: 5,
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100 hover:scale-105 hover:shadow-md transition-all duration-300"
            >
              <div className="text-yellow-400 text-lg mb-4">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="italic text-gray-700 leading-relaxed mb-6 text-base">
                “{testimonial.text}”
              </p>
              <h4 className="font-semibold text-gray-800 text-lg">— {testimonial.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section
        ref={sectionRefs[7]}
        id="cta"
        className={`py-24 bg-gradient-to-r from-red-500 to-orange-500 text-center relative overflow-hidden transition-all duration-800 ease-in ${
          isSectionVisible('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="absolute top-[-50%] left-[-50%] w-200 h-200 bg-radial-gradient animate-pulse-custom opacity-70"></div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10">
          Ready to satisfy your cravings?
        </h2>
        <button className="px-12 py-4 bg-white text-red-500 font-bold text-xl rounded-full shadow-xl hover:shadow-2xl hover:scale-107 hover:-translate-y-1 transition-all duration-300 relative z-10">
          Download the App
        </button>
        <p className="mt-4 text-white/90 text-sm relative z-10">Available on iOS & Android</p>
      </section>

      <Footer />
    </div>
  );
};

export default Home;