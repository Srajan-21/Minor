import React, { useState, useEffect, useRef } from 'react';
import { FaHome, FaCog, FaSearch, FaUser, FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from './CartContext';

const Navbar = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { state: cartState } = useCart();

  const handleLogout = async () => {
    await logout();
    setShowProfileMenu(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  // Close mobile menu when screen size changes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 
                   bg-white/30 backdrop-blur-md 
                   border border-orange-200/50 
                   shadow-xl rounded-full
                   w-full max-w-4xl px-4 md:px-6 py-2
                   hover:bg-white/40 transition-all duration-300">
      <div className="mx-auto">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link 
              to="/" 
              className="text-gray-800 text-xl md:text-2xl font-bold 
                         bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 
                         bg-clip-text text-transparent
                         hover:scale-105 transition-all duration-300"
            >
              TasteMate
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/"
              className="p-2 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group"
            >
              <FaHome size={18} />
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-4/5 transition-all duration-300"></span>
            </Link>
            <Link
              to="/preferences"
              className="p-2 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group"
            >
              <FaCog size={18} />
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-4/5 transition-all duration-300"></span>
            </Link>
            <Link
              to="/search"
              className="p-2 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group"
            >
              <FaSearch size={18} />
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-4/5 transition-all duration-300"></span>
            </Link>
            <Link
              to="/cart"
              className="p-2 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group"
            >
              <div className="relative">
                <FaShoppingCart size={18} />
                {cartState.totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {cartState.totalItems}
                  </span>
                )}
              </div>
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-4/5 transition-all duration-300"></span>
            </Link>
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="p-2 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group"
              >
                <FaUser size={18} />
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-4/5 transition-all duration-300"></span>
              </button>
              
              {/* Desktop Profile Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 
                                  bg-white/30 
                                  backdrop-blur-md 
                                  rounded-xl shadow-xl 
                                  border border-orange-200/50
                                  overflow-hidden 
                                  animate-fadeIn
                                  transition-all duration-300
                                  hover:bg-white/40">
                  <div className="py-2">
                    {isAuthenticated ? (
                      <>
                        <Link
                          to={user?.user_metadata?.type === 'restaurant' ? "/restaurant/dashboard" : "/profile"}
                          className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors border-b border-orange-100/50 font-medium"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          {user?.user_metadata?.type === 'restaurant' ? 'Dashboard' : (user?.user_metadata?.name || user?.email || 'Profile')}
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors border-b border-orange-100/50
                                     last:border-b-0"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          Login
                        </Link>
                        <Link
                          to="/signup"
                          className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          Signup
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-orange-500 transition-colors"
              >
                {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 pb-2 animate-fadeIn">
            <div className="flex flex-col justify-center items-center space-y-2 pt-2">
              <Link
                to="/"
                className="py-2 px-4 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaHome size={18} className="mr-3" />
                Home
                <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-16 transition-all duration-300"></span>
              </Link>
              <Link
                to="/preferences"
                className="py-2 px-4 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaCog size={18} className="mr-3" />
                Preferences
                <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-20 transition-all duration-300"></span>
              </Link>
              <Link
                to="/search"
                className="py-2 px-4 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaSearch size={18} className="mr-3" />
                Search
                <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-16 transition-all duration-300"></span>
              </Link>
              <Link
                to="/cart"
                className="py-2 px-4 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="relative mr-3">
                  <FaShoppingCart size={18} />
                  {cartState.totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {cartState.totalItems}
                    </span>
                  )}
                </div>
                Cart
                <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-16 transition-all duration-300"></span>
              </Link>
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="w-full text-left py-2 px-4 text-gray-700 hover:text-orange-500 transition-all duration-300 relative group flex items-center"
                >
                  <FaUser size={18} className="mr-3" />
                  Profile
                  <span className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-16 transition-all duration-300"></span>
                </button>
                
                {/* Mobile Profile Menu - Appears merged with navbar */}
                {showProfileMenu && (
                  <div className="mt-1 ml-4 mr-4 
                               bg-white/90 backdrop-blur-sm 
                               rounded-lg border border-orange-200/50
                               shadow-lg animate-fadeIn">
                    <div className="py-2">
                      {isAuthenticated ? (
                        <>
                          <Link
                            to={user?.user_metadata?.type === 'restaurant' ? "/restaurant/dashboard" : "/profile"}
                            className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors border-b border-orange-100/50 rounded-t-lg font-medium"
                            onClick={() => {
                              setShowProfileMenu(false);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            {user?.user_metadata?.type === 'restaurant' ? 'Dashboard' : (user?.user_metadata?.name || user?.email || 'Profile')}
                          </Link>
                          <button
                            onClick={() => {
                              handleLogout();
                            }}
                            className="w-full text-left px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors rounded-b-lg"
                          >
                            Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/login"
                            className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors border-b border-orange-100/50
                                     last:border-b-0 rounded-t-lg"
                            onClick={() => {
                              setShowProfileMenu(false);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            Login
                          </Link>
                          <Link
                            to="/signup"
                            className="block px-4 py-3 text-sm text-gray-800 
                                     hover:bg-orange-50 hover:text-orange-600 
                                     transition-colors rounded-b-lg"
                            onClick={() => {
                              setShowProfileMenu(false);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            Signup
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;