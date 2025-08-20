import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaUserGraduate, FaChalkboardTeacher, FaUserShield, FaUserCog } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const Signup = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const { isDark, currentTheme } = useTheme();

  const roles = [
    { id: 'student', name: 'Student', icon: <FaUserGraduate /> },
    { id: 'trainer', name: 'Trainer', icon: <FaChalkboardTeacher /> },
    { id: 'admin', name: 'Admin', icon: <FaUserShield /> },
    { id: 'superadmin', name: 'Super Admin', icon: <FaUserCog /> },
  ];

  const experienceOptions = [
    { value: '0-2', label: '0-2 years' },
    { value: '2-5', label: '2-5 years' },
    { value: '5-10', label: '5-10 years' },
    { value: '10+', label: '10+ years' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic here
  };

  const renderRoleSpecificFields = () => {
    switch (selectedRole) {
      case 'student':
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  College
                </label>
                <input
                  type="text"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Your College"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Department
                </label>
                <input
                  type="text"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Your Department"
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                Aadhar Number
              </label>
              <input
                type="text"
                required
                className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="Your Aadhar Number"
              />
            </div>
          </>
        );
      case 'trainer':
        return (
          <>
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                Experience
              </label>
              <select
                required
                className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                } ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              >
                <option value="">Select Experience</option>
                {experienceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                Role
              </label>
              <input
                type="text"
                required
                className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="Your Role"
              />
            </div>
          </>
        );
      case 'admin':
        return (
          <div>
            <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
              Role
            </label>
            <input
              type="text"
              required
              className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
              } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              placeholder="Your Role"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${
      isDark ? 'bg-[#0A0A0B]' : 'bg-gray-50'
    }`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        {/* Logo and Title */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex justify-center"
          >
            <div className="relative">
              <FaBrain className="text-5xl text-purple-500" />
              <motion.div
                className="absolute -inset-4 bg-purple-500/20 rounded-full blur-lg"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
            </div>
          </motion.div>
          <h2 className="mt-6 text-3xl font-extrabold bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
            Create Your Account
          </h2>
          <p className={`mt-2 text-sm ${currentTheme.text.secondary}`}>
            Join our learning community
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-4 gap-4">
          {roles.map((role) => (
            <motion.button
              key={role.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedRole(role.id)}
              className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                selectedRole === role.id
                  ? `${isDark ? 'bg-white/10' : 'bg-purple-50'} text-purple-500`
                  : `${isDark ? 'bg-white/5' : 'bg-white'} ${currentTheme.text.secondary}`
              }`}
            >
              <span className="text-2xl mb-2">{role.icon}</span>
              <span className="text-sm font-medium">{role.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Signup Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            {/* Common Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Your Full Name"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Username
                </label>
                <input
                  type="text"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Choose a Username"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Your Email"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Your Mobile Number"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Date of Birth
                </label>
                <input
                  type="date"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Gender
                </label>
                <select
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Role Specific Fields */}
            {renderRoleSpecificFields()}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Create Password"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text.secondary} mb-1`}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                    isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                  } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Confirm Password"
                />
              </div>
            </div>
          </div>

          <div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-purple-500 hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300`}
            >
              Create Account
            </motion.button>
          </div>
        </form>

        <div className="text-center">
          <p className={`text-sm ${currentTheme.text.secondary}`}>
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-purple-500 hover:text-purple-400">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup; 