import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, LogOut, ChevronRight } from 'lucide-react';
import SpiceAnimation from '../components/SpiceAnimation';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <SpiceAnimation />
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"
        />
        <div className="z-10 text-center px-4">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-black mb-6 spice-text-gradient drop-shadow-2xl"
          >
            ESSENCE OF LUXURY
          </motion.h2>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-spice-gold mb-10 max-w-2xl mx-auto"
          >
            Hand-picked, premium spices delivered from the world's most vibrant markets to your kitchen.
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/products"
              className="spice-gradient px-10 py-4 rounded-full text-xl font-bold hover:shadow-[0_0_30px_rgba(255,153,51,0.5)] transition-shadow flex items-center gap-2 mx-auto w-fit"
            >
              Explore Collection <ChevronRight />
            </Link>
          </motion.div>
        </div>

        {/* Floating elements placeholder */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 right-10 w-32 h-32 bg-spice-saffron/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-1/4 left-10 w-40 h-40 bg-spice-red/20 rounded-full blur-3xl"
        />
      </section>

      {/* Featured Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold mb-12 text-center">Featured Treasures</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-3xl overflow-hidden group cursor-pointer border-spice-gold/20 hover:border-spice-gold/50 transition-colors">
              <div className="h-64 bg-gray-800 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-1599307734111-9a79747c34f0?auto=format&fit=crop&q=80&w=400&sig=${i}`}
                  alt="Spice"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-bold mb-2 text-spice-saffron">Premium Selection {i}</h4>
                <p className="text-gray-400 mb-4">Finest quality spice sourced sustainably.</p>
                <Link to="/products" className="text-spice-gold font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Detail <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
