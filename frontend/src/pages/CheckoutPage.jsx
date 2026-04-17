import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CreditCard, Truck, MapPin, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';

const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({ street: '', city: '', zip: '' });
  const [paymentMethod, setPaymentMethod] = useState('Card');

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/order',
        { items: cart, total: cartTotal, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      clearCart();
      navigate('/tracking');
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 spice-text-gradient">Secure Checkout</h2>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <section className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MapPin className="text-spice-gold" /> Shipping Address
            </h3>
            <div className="space-y-4">
              <input
                placeholder="Street Address" required
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-spice-saffron outline-none"
                value={address.street} onChange={e => setAddress({...address, street: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="City" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-spice-saffron outline-none"
                  value={address.city} onChange={e => setAddress({...address, city: e.target.value})}
                />
                <input
                  placeholder="ZIP Code" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-spice-saffron outline-none"
                  value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="text-spice-gold" /> Payment Method
            </h3>
            <div className="space-y-3">
              {['Card', 'UPI', 'Cash on Delivery'].map(method => (
                <label key={method} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer border transition-colors ${paymentMethod === method ? 'border-spice-saffron bg-spice-saffron/10' : 'border-white/10 bg-white/5'}`}>
                  <input
                    type="radio" name="payment" value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? 'border-spice-saffron' : 'border-gray-500'}`}>
                    {paymentMethod === method && <div className="w-2.5 h-2.5 bg-spice-saffron rounded-full" />}
                  </div>
                  <span className="font-medium">{method}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="max-h-60 overflow-y-auto space-y-4 mb-6 pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} x {item.quantity}</span>
                  <span className="text-spice-gold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex justify-between font-bold text-xl">
                <span>Total</span>
                <span className="text-spice-saffron">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={loading}
            className="w-full spice-gradient text-white py-5 rounded-3xl font-black text-xl hover:shadow-[0_10px_40px_rgba(255,153,51,0.4)] transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'PLACE ORDER NOW'}
          </button>

          <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-1">
            <CheckCircle size={12} /> 256-bit SSL Secure Payment
          </p>
        </div>
      </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
