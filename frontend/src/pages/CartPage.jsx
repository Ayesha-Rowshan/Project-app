import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Navbar />
        <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={64} className="text-spice-gold opacity-20" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Your basket is empty</h2>
        <p className="text-gray-400 mb-10 max-w-md">Discover the finest spices and start building your collection of luxury flavors today.</p>
        <Link to="/products" className="spice-gradient px-8 py-3 rounded-full font-bold">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 spice-text-gradient">Your Collection</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-6 rounded-3xl flex items-center gap-6"
              >
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-spice-gold">${item.price} / unit</p>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl p-1">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-white/10 rounded-lg"><Minus size={16} /></button>
                  <span className="w-6 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-white/10 rounded-lg"><Plus size={16} /></button>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-500 mt-2">
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="glass p-8 rounded-3xl sticky top-32">
            <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-spice-saffron pt-4 border-t border-white/10">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full spice-gradient text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              Checkout <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default CartPage;
