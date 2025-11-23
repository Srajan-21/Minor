import React, { useEffect, useRef, useState } from 'react';
import Footer from '../Components/Footer'
import Navbar from '../Components/Navbar';

const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);

  const sectionRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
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

  const isSectionVisible = (id) => visibleSections.includes(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-200 pt-10 ">

      <Navbar />
      {/* Hero Section */}
      <section
        ref={sectionRefs[0]}
        id="hero"
        className={`flex items-center justify-between max-w-7xl mx-auto px-16 py-24 gap-16 transition-all duration-800 ease-in ${
          isSectionVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="flex-1">
          <h1 className="text-6xl font-black leading-tight text-gray-800 mb-6 tracking-tight">
            Discover. Crave. <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Order.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed font-normal">
            TasteMate brings your favorite meals to your doorstep — fast, fresh, and delicious.
          </p>
          <div className="flex gap-4">
            <button className="px-7 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden transform">
              Explore Restaurants
            </button>
            <button className="px-7 py-3 bg-transparent text-gray-800 font-semibold rounded-full border-2 border-orange-300 hover:bg-orange-50 hover:-translate-y-0.5 transition-all duration-300">
              How It Works
            </button>
          </div>
        </div>
        <div className="flex-1 text-center">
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
        className={`py-24 bg-white text-center transition-all duration-800 ease-in ${
          isSectionVisible('how-it-works') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          How TasteMate Works
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-8 mt-12">
          {[
            { number: 1, title: 'Choose Cuisine', desc: 'Browse top restaurants or search by dish, cuisine, or dietary need.' },
            { number: 2, title: 'Add to Cart', desc: 'Customize your meal, add extras, and checkout securely in seconds.' },
            { number: 3, title: 'Track & Enjoy', desc: 'Live order tracking. Get it hot at your door — or we’ll make it right.' },
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-3xl p-10 text-center shadow-md border border-white/70 hover:shadow-xl hover:-translate-y-2.5 transition-all duration-400"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 text-white text-2xl font-bold rounded-full mb-6">
                {step.number}
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Cuisines */}
      <section
        ref={sectionRefs[2]}
        id="cuisines"
        className={`py-24 text-center transition-all duration-800 ease-in ${
          isSectionVisible('cuisines') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          Popular Cuisines
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-8 mt-12">
          {[
            { name: 'Italian', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgTsduv_ImC_ZCHmwhuov-1X4BnSnvm4v8sg&s' },
            { name: 'Indian', img: 'https://res.cloudinary.com/hz3gmuqw6/image/upload/c_fill,q_auto,w_750/f_auto/tk-traditional-indian-foods-to-taste-in-2022-phpEXAXNS' },
            { name: 'Japanese', img: 'https://byfood.b-cdn.net/api/public/assets/58418/content?optimizer=image' },
            { name: 'Mexican', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvGyaM4KOL_t5plHULCfJosab3iT3dYr04Cw&s' },
          ].map((cuisine, index) => (
            <div
              key={index}
              className="relative h-72 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-400 cursor-pointer group"
            >
              <img
                src={cuisine.img}
                alt={cuisine.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent text-left">
                <h3 className="text-2xl font-semibold text-white mb-2">{cuisine.name}</h3>
                <button className="text-yellow-400 font-medium underline decoration-yellow-400 hover:translate-x-1 transition-transform duration-300">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={sectionRefs[3]}
        id="features"
        className={`py-24 bg-gray-50 text-center transition-all duration-800 ease-in ${
          isSectionVisible('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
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
              className="bg-white/70 backdrop-blur-md rounded-3xl p-12 text-center shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-3 transition-all duration-400"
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
        ref={sectionRefs[4]}
        id="testimonials"
        className={`py-24 bg-white text-center transition-all duration-800 ease-in ${
          isSectionVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          Loved by Foodies
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-8 mt-12">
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
              className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 shadow-md border border-white/60 hover:scale-105 hover:shadow-lg transition-all duration-300"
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
        ref={sectionRefs[5]}
        id="cta"
        className={`py-28 bg-gradient-to-r from-red-500 to-orange-500 text-center relative overflow-hidden transition-all duration-800 ease-in ${
          isSectionVisible('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="absolute top-[-50%] left-[-50%] w-200 h-200 bg-radial-gradient from-white/10 to-transparent animate-pulse opacity-70"></div>
        <style jsx>{`
          @keyframes pulse {
            0% { transform: scale(0.95); opacity: 0.7; }
            50% { transform: scale(1.05); opacity: 0.3; }
            100% { transform: scale(0.95); opacity: 0.7; }
          }
          .bg-radial-gradient {
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          }
          .animate-pulse {
            animation: pulse 4s infinite;
          }
        `}</style>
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