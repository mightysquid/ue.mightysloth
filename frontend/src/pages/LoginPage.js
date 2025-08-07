import React, { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/admin';

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to={from} />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      setLoading(false);
      return;
    }

    const result = await login(username, password);

    if (result.success) {
      // Navigation handled by AuthContext and ProtectedRoute
    } else {
      setError(result.error || 'Login failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-br from-ue-dark via-ue-dark-gray to-ue-dark">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-16 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Lock size={32} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold mb-2">Admin Login</h1>
          <p className="text-gray-400">Access the admin panel to manage content</p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="ue-card"
        >
          <form onSubmit={handleSubmit} className="ue-form">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-900/30 border border-red-600 rounded-lg p-4 mb-6 flex items-center text-red-400"
              >
                <AlertCircle size={20} className="mr-3 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Username Field */}
            <div className="ue-form-group">
              <label htmlFor="username" className="ue-label">
                Username
              </label>
              <div className="relative">
                <User 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
                />
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="ue-input pl-12"
                  placeholder="Enter your username"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="ue-form-group">
              <label htmlFor="password" className="ue-label">
                Password
              </label>
              <div className="relative">
                <Lock 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
                />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="ue-input pl-12 pr-12"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="ue-button w-full flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="loading-spinner"></div>
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <Lock size={20} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Demo Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2 text-blue-400">Demo Access</h3>
            <p className="text-sm text-gray-400 mb-3">
              For demonstration purposes, use these credentials:
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center bg-gray-800 rounded px-3 py-2">
                <span className="text-gray-300">Username:</span>
                <code className="text-blue-400 font-mono">admin</code>
              </div>
              <div className="flex justify-between items-center bg-gray-800 rounded px-3 py-2">
                <span className="text-gray-300">Password:</span>
                <code className="text-blue-400 font-mono">admin123</code>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Note: These are demo credentials for testing purposes
            </p>
          </div>
        </motion.div>

        {/* Security Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-gray-500">
            🔒 This admin panel is secured and requires authentication
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;