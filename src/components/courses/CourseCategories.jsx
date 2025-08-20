import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaRobot, FaCloud, FaMicrochip, FaBrain, FaArrowRight, FaUserSecret } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';


const categories = [
  {
    id: 'ai',
    title: 'AI Driven Humanoid Robot',
    description: 'An AI-driven humanoid robot engineered to think, learn, and interact like humans in real-world environments.',
    icon: <FaBrain className="text-4xl" />,
    color: 'from-purple-500 to-purple-600',
    route: '/courses/ai'
  },
  {
    id: 'robotics',
    title: 'AI in Industries',
    description: 'Revolutionizing industries with AI-driven automation, efficiency, and intelligent decision-making.',
    icon: <FaRobot className="text-4xl" />,
    color: 'from-blue-500 to-blue-600',
    route: '/courses/robotics'
  },
  {
    id: 'iot',
    title: 'IOT/IIOT',
    description: 'Connecting devices and systems through IoT/IIoT for smarter operations and real-time data insights.',
    icon: <FaMicrochip className="text-4xl" />,
    color: 'from-green-500 to-blue-500',
    route: '/courses/iot'
  },
  {
    id: 'cloud',
    title: 'Cloud and Edge Computing',
    description: 'Delivering seamless scalability and real-time processing with integrated Cloud and Edge Computing solutions.',
    icon: <FaCloud className="text-4xl" />,
    color: 'from-blue-500 to-purple-500',
    route: '/courses/cloud'
  },
  {
    id: 'cybersecurity',
    title: 'Cyber Security and Digital Forensics',
    description: 'Protecting digital assets and uncovering cyber threats with advanced Cyber Security and Digital Forensics solutions.',
    icon: <FaUserSecret className="text-4xl" />,
    color: 'from-blue-500 to-purple-500',
    route: '/courses/cybersecurity'
  }
];

const CourseCategories = ({ hideHeader = false }) => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="py-20">
      {/* Section Header */}
      {!hideHeader && (
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`inline-block px-4 py-2 rounded-full text-sm mb-6 border ${
              isDark 
                ? 'bg-white/5 border-white/10 text-gray-300'
                : 'bg-purple-50 border-purple-100 text-purple-600'
            }`}
          >
          <span className="mr-2 text-purple-500">✦</span>
            Explore Our Courses
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            Explore Our{' '}
            <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-transparent bg-clip-text">
              Course Categories
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-xl max-w-4xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
          >
            Discover a wide range of technology courses designed to help you master the skills of tomorrow.
          </motion.p>
        </div>
      )}

      {/* Course Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative cursor-pointer"
            onClick={() => navigate(category.route)}
          >
            <div className={`h-full rounded-2xl p-6 ${
              isDark
                ? 'bg-white/5 hover:bg-white/10'
                : 'bg-white hover:bg-purple-50'
              } border ${
                isDark
                  ? 'border-purple-500/20 hover:border-purple-500/40'
                  : 'border-purple-100 hover:border-purple-300'
              } transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10`}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300 ${
                isDark ? 'shadow-lg shadow-purple-500/20' : 'shadow-lg shadow-purple-200'
              }`}>
                <div className="text-white">
                  {category.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className={`text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${category.color} transition-all duration-300 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {category.title}
              </h3>

              <p className={`mb-6 text-justify ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {category.description}
              </p>

              {/* Explore Button */}
              <div className={`inline-flex items-center gap-2 text-sm font-semibold ${
                isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
              } transition-colors duration-300`}>
                Explore Courses
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>

            {/* Gradient Background Effect */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CourseCategories;