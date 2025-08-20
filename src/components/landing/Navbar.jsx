import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaSignInAlt, FaUserGraduate } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from '../common/ThemeToggle';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/logo-dark.png';
import './Navbar.css';

// Navigation Links

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'iSpark-VTU', href: '/ispark-vtu' },
  { name: 'Courses', href: '/coursessection' },
  {
    name: 'Products',
    href: '/products',
    dropdown: [
      { name: 'Humanoid AI Teacher Robots', href: '/products/humanoid-ai-teacher-robot' },
      { name: 'CoE Lab', href: '/products/coe-lab' }
    ],
  },
  { name: 'Success Stories', href: '/success-stories' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll to set active section and navbar style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['about', 'vtu', 'courses', 'products', 'success-stories'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleNavigation = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (href) =>
    href.startsWith('#')
      ? activeSection === href.substring(1)
      : location.pathname === href || location.pathname.startsWith(href + '/');

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? `${isDark ? 'bg-[#0A0A0B]/95' : 'bg-white/95'} backdrop-blur-md shadow-lg`
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/')}
          >
            <img src={logo} alt="Logo" className="h-10" />
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 relative">
            {navLinks.map((link, index) => (
              <div key={link.name} className="relative group">
                <motion.button
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`nav-link px-4 py-2 font-medium transition-all duration-300 ${
                    isActive(link.href) ? 'nav-link-active' : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (link.dropdown) {
                      setOpenDropdown(openDropdown === link.name ? null : link.name);
                    } else {
                      handleNavigation(link.href);
                    }
                  }}
                >
                  {link.name}
                </motion.button>

                {/* Dropdown Menu */}
                {link.dropdown && openDropdown === link.name && (
                  <div
                    className="absolute top-full left-0 mt-2 bg-white dark:bg-[#0A0A0B] shadow-lg rounded-lg py-2 w-56 z-50"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {link.dropdown.map((sub) => (
                      <button
                        key={sub.name}
                        className="w-full text-left px-4 py-2 hover:bg-purple-100 dark:hover:bg-white/10 rounded-md"
                        onClick={() => handleNavigation(sub.href)}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 font-semibold flex items-center gap-2 transition text-gray-900 dark:text-white"
              >
                <FaSignInAlt className="text-violet-500" />
                <span className="hover:bg-gradient-to-r hover:from-violet-500 hover:to-blue-500 hover:text-transparent hover:bg-clip-text">
                  Sign In
                </span>
              </motion.button>
            </Link>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.08 }}
                className="px-6 py-2 rounded-full flex items-center gap-2 font-semibold shadow-lg transition
                  bg-gradient-to-r from-violet-600 to-blue-600 hover:from-blue-600 hover:to-violet-600 text-white"
              >
                <FaUserGraduate className="text-white" />
                <span>Get Started</span>
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-2xl text-gray-700 dark:text-gray-300"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`${isDark ? 'bg-[#0A0A0B]/95' : 'bg-white/95'} md:hidden shadow-lg`}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <button
                    className="flex justify-between items-center w-full px-4 py-3 rounded-lg hover:bg-purple-50 dark:hover:bg-white/10"
                    onClick={() =>
                      link.dropdown
                        ? setOpenDropdown(openDropdown === link.name ? null : link.name)
                        : handleNavigation(link.href)
                    }
                  >
                    {link.name}
                    {link.dropdown && <span>{openDropdown === link.name ? '-' : '+'}</span>}
                  </button>
                  {link.dropdown && openDropdown === link.name && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      {link.dropdown.map((sub) => (
                        <button
                          key={sub.name}
                          className="px-4 py-2 hover:bg-purple-50 dark:hover:bg-white/10 rounded-md"
                          onClick={() => handleNavigation(sub.href)}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <hr className="border-gray-200 dark:border-gray-700" />
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="px-4 py-3 flex gap-2">
                  <FaSignInAlt /> Sign In
                </div>
              </Link>
              <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="px-4 py-3 bg-purple-600 text-white rounded-lg flex gap-2">
                  <FaUserGraduate /> Get Started
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
