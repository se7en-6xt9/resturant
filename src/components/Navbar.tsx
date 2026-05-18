import { Link, useLocation } from 'react-router';
import { ShoppingCart, Menu as MenuIcon, X, Coffee } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import { AnimatePresence, motion } from 'motion/react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const cart = useStore((state) => state.cart);
  
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Order Status', path: '/status' },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-coffee-900 shadow-lg shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link to="/home" className="flex items-center gap-3 group" onClick={closeMenu}>
            <div className="bg-coffee-300 w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-coffee-900 font-bold text-xl">B</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-cream-50 tracking-tight">Brew Haven</h1>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest transition-colors hover:text-coffee-300",
                  location.pathname === link.path ? "text-coffee-300 font-bold" : "text-cream-100"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block ml-4 px-3 py-1 bg-coffee-300/20 border border-coffee-300 rounded text-coffee-300 text-[10px] uppercase font-bold tracking-widest">
              ADMIN MODE
            </div>
            <Link 
              to="/cart" 
              className="relative p-2 text-cream-100 hover:text-coffee-300 transition-colors"
              onClick={closeMenu}
            >
              <ShoppingCart size={24} />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-coffee-900 bg-coffee-300 rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-2 text-cream-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-cream-50 border-b border-cream-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "block px-3 py-2 rounded-md text-sm uppercase tracking-widest font-bold",
                    location.pathname === link.path
                      ? "bg-coffee-800 text-cream-50"
                      : "text-coffee-900 hover:bg-cream-100"
                  )}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin"
                className="block px-3 py-2 text-xs font-bold tracking-widest uppercase text-coffee-500 mt-4"
                onClick={closeMenu}
              >
                Admin Login
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
