import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      navigate('/admin-dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-spice-dark bg-gradient-to-br from-spice-red/20 to-spice-dark">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-10 rounded-3xl w-full max-w-md border-spice-gold/30"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-spice-gold uppercase tracking-widest">Admin Access</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-spice-saffron mb-2">Admin Email</label>
            <input
              type="email"
              className="w-full bg-black/40 border border-spice-gold/20 rounded-xl p-3 text-white focus:border-spice-gold"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-spice-saffron mb-2">Password</label>
            <input
              type="password"
              className="w-full bg-black/40 border border-spice-gold/20 rounded-xl p-3 text-white focus:border-spice-gold"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full bg-spice-gold text-spice-dark py-3 rounded-xl font-black hover:bg-spice-saffron transition-colors">
            ENTER DASHBOARD
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;
