import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Search, Filter, ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import SpiceAnimation from '../components/SpiceAnimation';
import Navbar from '../components/Navbar';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100);
  const [sortBy, setSortBy] = useState('name');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || p.category === category) &&
      p.price <= maxPrice
    );

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else result.sort((a, b) => a.name.localeCompare(b.name));

    setFilteredProducts(result);
  }, [search, category, maxPrice, sortBy, products]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navbar />
      <SpiceAnimation />
      <div className="max-w-7xl mx-auto p-6 md:p-10 relative z-10">
        <header className="mb-12">
          <h2 className="text-5xl font-bold mb-8 spice-text-gradient">The Spice Bazaar</h2>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-between glass p-6 rounded-3xl">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search your flavor..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-spice-saffron"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-4 w-full md:w-auto">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-spice-gold" />
                <select
                  className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(c => <option key={c} value={c} className="bg-spice-dark">{c}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
                <span className="text-xs text-gray-400 uppercase tracking-widest">Max Price: ${maxPrice}</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="accent-spice-saffron w-24 h-1 cursor-pointer"
                />
              </div>

              <select
                className="bg-white/5 border border-white/10 rounded-xl p-3 focus:outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name" className="bg-spice-dark">Sort by Name</option>
                <option value="price-low" className="bg-spice-dark">Price: Low to High</option>
                <option value="price-high" className="bg-spice-dark">Price: High to Low</option>
              </select>
            </div>
          </div>
        </header>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="glass rounded-3xl overflow-hidden group border-white/5 hover:border-spice-saffron/30 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Link to={`/product/${product.id}`} className="bg-white text-spice-dark p-3 rounded-full hover:bg-spice-saffron hover:text-white transition-colors">
                      <Eye size={20} />
                    </Link>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-spice-saffron text-white p-3 rounded-full hover:bg-spice-red transition-colors"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{product.name}</h3>
                    <span className="text-spice-gold font-bold">${product.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs px-3 py-1 bg-white/10 rounded-full text-spice-saffron">{product.category}</span>
                    <span className="text-spice-gold text-sm">★ {product.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductsPage;
