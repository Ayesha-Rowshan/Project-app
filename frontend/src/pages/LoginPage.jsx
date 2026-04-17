import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-spice-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 rounded-3xl w-full max-w-md z-10"
      >
        <h2 className="text-4xl font-bold mb-6 text-center spice-text-gradient">Welcome Back</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-spice-gold mb-2">Email</label>
            <input
              type="email"
              className="w-full bg-white/10 border border-white/20 rounded-xl p-3 focus:outline-none focus:border-spice-saffron"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-spice-gold mb-2">Password</label>
            <input
              type="password"
              className="w-full bg-white/10 border border-white/20 rounded-xl p-3 focus:outline-none focus:border-spice-saffron"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full spice-gradient text-white py-3 rounded-xl font-bold hover:scale-105 transition-transform">
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
