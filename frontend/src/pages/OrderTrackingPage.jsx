import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const OrderTrackingPage = () => {
  const [orders, setOrders] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data.reverse());
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrders();
  }, [token]);

  const statuses = ['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  const getStatusIndex = (status) => statuses.indexOf(status);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Navbar />
        <h2 className="text-2xl font-bold mb-4">No orders found</h2>
        <Link to="/products" className="text-spice-saffron underline">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 spice-text-gradient">Track Your Treasures</h2>

      <div className="space-y-12">
        {orders.map((order) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-[2rem] border-spice-gold/10"
          >
            <div className="flex flex-col md:flex-row justify-between mb-8 border-b border-white/5 pb-6 gap-4">
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest">Order ID</p>
                <p className="text-xl font-bold text-spice-gold">#{order.id}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest">Expected Delivery</p>
                <p className="text-xl font-bold">3-5 Business Days</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm uppercase tracking-widest">Total Amount</p>
                <p className="text-xl font-bold text-spice-saffron">${order.total.toFixed(2)}</p>
              </div>
            </div>

            <div className="relative flex justify-between items-center px-2">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(getStatusIndex(order.status) / (statuses.length - 1)) * 100}%` }}
                className="absolute top-1/2 left-0 h-1 bg-spice-gold -translate-y-1/2 z-0 transition-all duration-1000"
              ></motion.div>

              {statuses.map((s, i) => {
                const isActive = i <= getStatusIndex(order.status);
                const isCurrent = i === getStatusIndex(order.status);
                return (
                  <div key={s} className="relative z-10 flex flex-col items-center group">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${isActive ? 'bg-spice-gold text-spice-dark' : 'bg-spice-dark border border-white/20 text-gray-500'}`}>
                      {i === 0 && <ShoppingBag size={18} />}
                      {i === 1 && <Package size={18} />}
                      {i === 2 && <Truck size={18} />}
                      {i === 3 && <Package size={18} />}
                      {i === 4 && <CheckCircle size={18} />}
                    </div>
                    <p className={`absolute -bottom-8 whitespace-nowrap text-xs font-bold transition-colors ${isActive ? 'text-spice-gold' : 'text-gray-500'}`}>
                      {s}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="font-bold mb-4 flex items-center gap-2"><Clock size={16} /> Latest Activity</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-2 h-2 bg-spice-gold rounded-full mt-1.5 shrink-0"></div>
                    <div>
                      <p className="font-medium text-sm">Order {order.status}</p>
                      <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="font-bold mb-4 flex items-center gap-2"><Package size={16} /> Items</h4>
                <div className="space-y-2">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-300">{item.name} x {item.quantity}</span>
                      <span className="text-spice-gold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
