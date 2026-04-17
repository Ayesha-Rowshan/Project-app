import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingCart, ChevronLeft } from 'lucide-react';
import Navbar from '../components/Navbar';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        const found = res.data.find(p => p.id === parseInt(id));
        setProduct(found);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 md:p-20">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-spice-gold mb-10 hover:text-spice-saffron transition-colors"
      >
        <ChevronLeft size={20} /> Back to Bazaar
      </button>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-spice-gold/20 rounded-full blur-3xl group-hover:bg-spice-saffron/30 transition-colors"></div>
          <img
            src={product.image}
            alt={product.name}
            className="relative w-full aspect-square object-cover rounded-[3rem] shadow-2xl border border-white/10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <span className="text-spice-saffron font-bold tracking-widest uppercase text-sm">{product.category}</span>
            <h2 className="text-5xl font-black mt-2 mb-4">{product.name}</h2>
            <div className="flex items-center gap-2 text-spice-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
              ))}
              <span className="ml-2 text-white/60">({product.rating} Rating)</span>
            </div>
          </div>

          <p className="text-xl text-gray-300 leading-relaxed italic">
            "{product.description}"
          </p>

          <div className="text-4xl font-bold text-spice-saffron">
            ${product.price}
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-2">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <Minus size={20} />
              </button>
              <span className="text-2xl font-bold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>

            <button
              onClick={() => addToCart(product, quantity)}
              className="flex-1 spice-gradient text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform"
            >
              <ShoppingCart size={24} /> Add to Cart
            </button>
          </div>

          <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-4 text-sm text-gray-400">
            <div>✓ Ethically Sourced</div>
            <div>✓ Premium Grade</div>
            <div>✓ Fresh Harvest</div>
            <div>✓ Airtight Packaging</div>
          </div>
        </motion.div>
      </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
