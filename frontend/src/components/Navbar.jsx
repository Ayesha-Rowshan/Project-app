import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
      <Link to="/dashboard" className="text-2xl font-bold spice-text-gradient">SPICE PALACE</Link>
      <div className="flex items-center gap-6">
        <Link to="/products" className="hover:text-spice-saffron transition-colors font-medium">Shop</Link>
        <Link to="/cart" className="hover:text-spice-saffron transition-colors flex items-center gap-2 relative">
          <ShoppingBag size={20} />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-spice-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </Link>
        {user?.role === 'admin' && (
          <Link to="/admin-dashboard" className="text-spice-gold hover:text-spice-saffron flex items-center gap-1">
            <User size={18} /> Admin
          </Link>
        )}
        <button onClick={logout} className="flex items-center gap-1 text-red-400 hover:text-red-500 transition-colors">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
