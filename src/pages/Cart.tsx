import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Cart() {
  const { cart, updateCartQuantity, removeFromCart, placeOrder } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    tableOrAddress: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    const orderId = placeOrder(formData);
    if (orderId) {
      navigate('/status');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-20 flex flex-col items-center justify-center bg-cream-50">
        <div className="p-6 bg-coffee-100 rounded-full text-coffee-500 mb-6">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-serif text-coffee-900 mb-4">Your cart is empty</h2>
        <p className="text-coffee-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/menu" 
          className="px-8 py-3 bg-coffee-600 text-cream-50 rounded-lg hover:bg-coffee-700 transition"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/menu" className="inline-flex items-center text-coffee-600 hover:text-coffee-800 mb-8 font-medium">
          <ArrowLeft size={18} className="mr-2" /> Continue Shopping
        </Link>

        <h1 className="text-4xl font-serif font-bold text-coffee-900 mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-7 space-y-6">
            {cart.map((item) => (
              <div 
                key={item.menuItem.id} 
                className="flex items-center gap-6 p-4 bg-white rounded-2xl shadow-sm border border-cream-200"
              >
                <img 
                  src={item.menuItem.image} 
                  alt={item.menuItem.name} 
                  className="w-24 h-24 object-cover rounded-xl border border-cream-200"
                />
                <div className="flex-grow">
                  <h3 className="font-serif text-lg font-bold text-coffee-900">{item.menuItem.name}</h3>
                  <p className="text-coffee-300 font-bold mb-3">${item.menuItem.price.toFixed(2)}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-cream-50 rounded border border-cream-200">
                      <button 
                        onClick={() => updateCartQuantity(item.menuItem.id, item.quantity - 1)}
                        className="p-2 text-coffee-700 hover:bg-cream-100 transition"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-bold text-coffee-900 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.menuItem.id, item.quantity + 1)}
                        className="p-2 text-coffee-700 hover:bg-cream-100 transition"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.menuItem.id)}
                      className="text-coffee-500 hover:text-coffee-900 transition p-2"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="text-right font-bold text-coffee-900">
                  ${(item.menuItem.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-cream-200 sticky top-28">
              <h2 className="text-lg font-serif font-bold text-coffee-900 mb-6">Current Order</h2>
              
              <div className="space-y-3 mb-6 pb-6 border-b border-cream-200 text-coffee-800 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (5%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base uppercase tracking-widest font-bold text-coffee-900 pt-3">
                  <span>Total</span>
                  <span className="text-2xl font-serif font-black text-coffee-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-coffee-500 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-300 text-coffee-900 shadow-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-coffee-500 mb-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-300 text-coffee-900 shadow-sm"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-coffee-500 mb-1">Table No. or Address</label>
                  <textarea
                    required
                    value={formData.tableOrAddress}
                    onChange={(e) => setFormData({ ...formData, tableOrAddress: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-300 text-coffee-900 shadow-sm"
                    placeholder="Table 4 OR 123 Main St..."
                    rows={2}
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-coffee-300 text-coffee-900 py-4 rounded-xl font-bold shadow-lg shadow-coffee-300/20 uppercase tracking-widest text-sm mb-3 transition-transform hover:-translate-y-0.5"
                >
                  Place Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
