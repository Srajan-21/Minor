import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SplashScreen = () => {
  const textRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    const container = containerRef.current;
    
    // Animate background gradient
    gsap.to(container, {
      duration: 2,
      background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      ease: "power2.inOut"
    });
    
    // Animate text with more sophisticated effect
    gsap.fromTo(
      el,
      { 
        opacity: 0, 
        scale: 0.3,
        y: 50,
        filter: "blur(10px)"
      },
      { 
        opacity: 1, 
        scale: 1, 
        y: 0,
        filter: "blur(0px)",
        duration: 1.8, 
        ease: "elastic.out(1, 0.7)",
        stagger: 0.1
      }
    );
    
    // Add a subtle pulse at the end
    gsap.to(el, {
      duration: 1.5,
      scale: 1.05,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut",
      delay: 1.8
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      className="flex items-center justify-center h-screen bg-gradient-to-br from-amber-50 to-orange-200 transition-colors duration-1000"
    >
      <h1
        ref={textRef}
        className="text-gray-800 text-6xl md:text-8xl font-black tracking-wider select-none
                  bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 
                  bg-clip-text text-transparent
                  drop-shadow-lg"
      >
        TasteMate
      </h1>
    </div>
  );
};

export default SplashScreen;