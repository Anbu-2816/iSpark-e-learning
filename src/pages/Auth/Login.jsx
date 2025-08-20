import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaUserGraduate, FaChalkboardTeacher, FaUserShield, FaUserCog } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const { isDark, currentTheme } = useTheme();

  const roles = [
    { id: 'student', name: 'Student', icon: <FaUserGraduate /> },
    { id: 'trainer', name: 'Trainer', icon: <FaChalkboardTeacher /> },
    { id: 'admin', name: 'Admin', icon: <FaUserShield /> },
    { id: 'superadmin', name: 'Super Admin', icon: <FaUserCog /> },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${
      isDark ? 'bg-[#0A0A0B]' : 'bg-gray-50'
    }`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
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
            Welcome Back
          </h2>
          <p className={`mt-2 text-sm ${currentTheme.text.secondary}`}>
            Sign in to your account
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

        {/* Login Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="username" className="sr-only">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="Username"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className={`appearance-none rounded-lg relative block w-full px-4 py-3 border ${
                  isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-white'
                } placeholder-gray-500 ${currentTheme.text.primary} focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className={`h-4 w-4 rounded border-gray-300 text-purple-500 focus:ring-purple-500 ${
                  isDark ? 'bg-white/5' : 'bg-white'
                }`}
              />
              <label htmlFor="remember-me" className={`ml-2 block text-sm ${currentTheme.text.secondary}`}>
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className={`font-medium text-purple-500 hover:text-purple-400`}>
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-purple-500 hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300`}
            >
              Sign in
            </motion.button>
          </div>
        </form>

        <div className="text-center">
          <p className={`text-sm ${currentTheme.text.secondary}`}>
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-purple-500 hover:text-purple-400">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login; 