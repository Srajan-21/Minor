import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../Components/Footer'
import Navbar from '../Components/Navbar';


const FoodBot = () => {
  const navigate = useNavigate();
  const [visibleSections, setVisibleSections] = useState([]);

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
            Meet Your <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">FoodBot</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto leading-relaxed font-normal">
            Your AI-powered food assistant to discover new cuisines, get personalized recommendations, and chat about your cravings.
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/chatbot')} className="px-7 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden transform">
              Start Chatting
            </button>
            <button className="px-7 py-3 bg-transparent text-gray-800 font-semibold rounded-full border-2 border-orange-300 hover:bg-orange-50 hover:-translate-y-0.5 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={sectionRefs[1]}
        id="features"
        className={`py-24 bg-white text-center transition-all duration-800 ease-in ${
          isSectionVisible('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-12 relative inline-block">
          What Can FoodBot Do?
          <span className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto px-8">
          {[
            { icon: '🤖', title: 'Personalized Recommendations', desc: 'Get meal suggestions based on your preferences and dietary needs.' },
            { icon: '🍽️', title: 'Cuisine Exploration', desc: 'Discover new dishes and restaurants tailored to your taste.' },
            { icon: '💬', title: '24/7 Chat Support', desc: 'Ask questions anytime about food, orders, or anything culinary.' },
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

      {/* CTA Section */}
      <section
        ref={sectionRefs[2]}
        id="cta"
        className={`py-28 bg-gradient-to-r from-red-500 to-orange-500 text-center relative overflow-hidden transition-all duration-800 ease-in ${
          isSectionVisible('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 relative z-10">
          Ready to Chat with FoodBot?
        </h2>
        <button onClick={() => navigate('/chatbot')} className="px-12 py-4 bg-white text-red-500 font-bold text-xl rounded-full shadow-xl hover:shadow-2xl hover:scale-107 hover:-translate-y-1 transition-all duration-300 relative z-10">
          Open FoodBot
        </button>
      </section>

      <Footer/>
    </div>
  );
};

export default FoodBot;
