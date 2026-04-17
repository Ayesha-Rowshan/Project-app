import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package, ShoppingBag, Users, Check } from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState('products');
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', description: '', image: '' });
  const { token, logout } = useAuth();

  const fetchAll = async () => {
    try {
      const prodRes = await axios.get('http://localhost:5000/api/products');
      setProducts(prodRes.data);
      const orderRes = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(orderRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [token]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', newProduct, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewProduct({ name: '', category: '', price: '', description: '', image: '' });
      fetchAll();
    } catch (err) {
      alert('Error adding product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAll();
    } catch (err) {
      alert('Error deleting product');
    }
  };

  const handleUpdateStatus = async (orderId, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/orders/${orderId}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAll();
    } catch (err) {
      alert('Error updating status');
    }
  };

  return (
    <div className="min-h-screen flex bg-spice-dark">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/5 p-6 flex flex-col">
        <h2 className="text-xl font-bold text-spice-gold mb-12 uppercase tracking-tighter">Spice Admin</h2>
        <nav className="space-y-4 flex-1">
          <button
            onClick={() => setView('products')}
            className={`w-full text-left p-4 rounded-2xl flex items-center gap-3 transition-colors ${view === 'products' ? 'bg-spice-gold text-spice-dark font-bold' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <ShoppingBag size={20} /> Products
          </button>
          <button
            onClick={() => setView('orders')}
            className={`w-full text-left p-4 rounded-2xl flex items-center gap-3 transition-colors ${view === 'orders' ? 'bg-spice-gold text-spice-dark font-bold' : 'hover:bg-white/5 text-gray-400'}`}
          >
            <Package size={20} /> Orders
          </button>
          <button className="w-full text-left p-4 rounded-2xl flex items-center gap-3 text-gray-400 hover:bg-white/5">
            <Users size={20} /> Users
          </button>
        </nav>
        <button onClick={logout} className="mt-auto p-4 text-red-400 hover:bg-red-400/10 rounded-2xl text-left">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        {view === 'products' ? (
          <div className="space-y-10">
            <header className="flex justify-between items-center">
              <h3 className="text-3xl font-bold">Manage Products</h3>
              <button className="spice-gradient px-6 py-2 rounded-xl font-bold flex items-center gap-2"><Plus size={20} /> New Product</button>
            </header>

            <form onSubmit={handleAddProduct} className="glass p-8 rounded-3xl grid grid-cols-2 md:grid-cols-3 gap-6">
              <input
                placeholder="Name" required className="bg-white/5 border border-white/10 rounded-xl p-3"
                value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}
              />
              <input
                placeholder="Category" required className="bg-white/5 border border-white/10 rounded-xl p-3"
                value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}
              />
              <input
                placeholder="Price" required type="number" className="bg-white/5 border border-white/10 rounded-xl p-3"
                value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})}
              />
              <input
                placeholder="Image URL" required className="bg-white/5 border border-white/10 rounded-xl p-3 col-span-2"
                value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})}
              />
              <button type="submit" className="bg-spice-gold text-spice-dark font-bold rounded-xl p-3">Add Product</button>
              <textarea
                placeholder="Description" required className="bg-white/5 border border-white/10 rounded-xl p-3 col-span-full"
                value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
              />
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p.id} className="glass p-4 rounded-2xl flex items-center gap-4">
                  <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{p.name}</p>
                    <p className="text-spice-gold text-sm">${p.price}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/5 rounded-lg text-blue-400"><Edit size={16} /></button>
                    <button onClick={() => handleDeleteProduct(p.id)} className="p-2 bg-white/5 rounded-lg text-red-400"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-10">
             <header><h3 className="text-3xl font-bold">Manage Orders</h3></header>
             <div className="space-y-6">
               {orders.map(order => (
                 <div key={order.id} className="glass p-8 rounded-3xl flex flex-col md:flex-row justify-between gap-6">
                   <div>
                     <p className="text-spice-gold font-bold">Order #{order.id}</p>
                     <p className="text-gray-400 text-sm">{new Date(order.createdAt).toLocaleString()}</p>
                     <div className="mt-4">
                        {order.items.map(i => <p key={i.id} className="text-sm">{i.name} x {i.quantity}</p>)}
                     </div>
                   </div>
                   <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-4">
                        <span className={`px-4 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-spice-saffron/20 text-spice-saffron'}`}>
                          {order.status}
                        </span>
                        <select
                          className="bg-white/5 border border-white/10 rounded-lg p-2 text-sm"
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        >
                          {['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'].map(s => <option key={s} value={s} className="bg-spice-dark">{s}</option>)}
                        </select>
                      </div>
                      <p className="text-2xl font-bold">${order.total.toFixed(2)}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
