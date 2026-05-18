import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useStore, Category, OrderStatus, MenuItem } from '../store/useStore';
import { format } from 'date-fns';
import { LogOut, Plus, Edit2, Trash2, CheckCircle2, Clock, Package } from 'lucide-react';

export function AdminDashboard() {
  const { 
    isAdminAuthenticated, 
    setAdminAuthenticated, 
    orders, 
    updateOrderStatus,
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem
  } = useStore();
  
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'menu'>('orders');

  // Menu Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Coffee' as Category,
    price: 0,
    description: '',
    image: ''
  });

  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate('/admin');
    }
  }, [isAdminAuthenticated, navigate]);

  const handleLogout = () => {
    setAdminAuthenticated(false);
    navigate('/admin');
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const resetForm = () => {
    setFormData({ name: '', category: 'Coffee', price: 0, description: '', image: '' });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleEditClick = (item: MenuItem) => {
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      image: item.image
    });
    setIsEditing(true);
    setEditingId(item.id);
    setActiveTab('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && editingId) {
      updateMenuItem(editingId, formData);
    } else {
      addMenuItem(formData);
    }
    resetForm();
  };

  if (!isAdminAuthenticated) return null;

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* Admin Header */}
      <header className="bg-coffee-900 text-cream-50 py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-10 shadow-md">
        <h1 className="font-serif text-2xl font-bold">Admin Dashboard</h1>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 hover:bg-coffee-800 rounded-lg transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-cream-200 px-6 md:px-12 flex gap-8">
        <button 
          onClick={() => setActiveTab('orders')}
          className={`py-4 font-semibold border-b-2 transition-colors ${activeTab === 'orders' ? 'border-coffee-600 text-coffee-800' : 'border-transparent text-coffee-500 hover:text-coffee-700'}`}
        >
          Orders Manager
        </button>
        <button 
          onClick={() => setActiveTab('menu')}
          className={`py-4 font-semibold border-b-2 transition-colors ${activeTab === 'menu' ? 'border-coffee-600 text-coffee-800' : 'border-transparent text-coffee-500 hover:text-coffee-700'}`}
        >
          Menu Manager
        </button>
      </div>

      <main className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full">
        
        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-coffee-900 mb-6">Recent Orders</h2>
            
            {orders.length === 0 ? (
              <div className="text-center py-12 text-coffee-500 bg-white rounded-xl shadow-sm">No orders received yet.</div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-cream-200">
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 border-b border-cream-100 pb-4">
                    <div>
                      <div className="font-mono text-coffee-600 mb-1">ID: {order.id}</div>
                      <div className="font-bold text-lg text-coffee-900">{order.customerDetails.name}</div>
                      <div className="text-sm text-coffee-600">{format(new Date(order.date), 'PPpp')}</div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-coffee-800">Status:</span>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className={`px-4 py-2 rounded-lg font-semibold border-0 focus:ring-2 focus:ring-coffee-400 ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-bold text-coffee-900 mb-3 text-sm uppercase tracking-wider">Items</h4>
                      <ul className="space-y-2">
                        {order.items.map(item => (
                          <li key={item.menuItem.id} className="flex justify-between text-coffee-800">
                            <span>{item.quantity}x {item.menuItem.name}</span>
                            <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 pt-3 border-t border-cream-100 flex justify-between font-bold text-coffee-900">
                        <span>Total (inc. tax)</span>
                        <span>${(order.total * 1.05).toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="bg-cream-50 p-4 rounded-lg">
                      <h4 className="font-bold text-coffee-900 mb-2 text-sm uppercase tracking-wider">Customer Details</h4>
                      <p className="text-coffee-800 mb-1">Phone: {order.customerDetails.phone}</p>
                      <p className="text-coffee-800">Address/Table: {order.customerDetails.tableOrAddress}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* MENU TAB */}
        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-cream-200 lg:sticky top-24">
              <h3 className="font-bold text-xl text-coffee-900 mb-6">
                {isEditing ? 'Edit Menu Item' : 'Add New Item'}
              </h3>
              <form onSubmit={handleMenuSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-coffee-800">Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-cream-200 bg-cream-50 text-coffee-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-coffee-800">Category</label>
                  <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})} className="w-full px-3 py-2 rounded-lg border border-cream-200 bg-cream-50 text-coffee-900">
                    <option value="Coffee">Coffee</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Meals">Meals</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-coffee-800">Price ($)</label>
                  <input required type="number" step="0.01" value={formData.price || ''} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} className="w-full px-3 py-2 rounded-lg border border-cream-200 bg-cream-50 text-coffee-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-coffee-800">Image URL</label>
                  <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-cream-200 bg-cream-50 text-coffee-900" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-coffee-800">Description</label>
                  <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-cream-200 bg-cream-50 text-coffee-900 resize-none" />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button type="submit" className="flex-1 bg-coffee-800 hover:bg-coffee-700 text-white py-2 rounded-lg font-medium transition">
                    {isEditing ? 'Save Changes' : 'Add Item'}
                  </button>
                  {isEditing && (
                    <button type="button" onClick={resetForm} className="px-4 bg-cream-200 hover:bg-cream-300 text-coffee-800 py-2 rounded-lg transition">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-cream-200 flex gap-4 items-center">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-coffee-900">{item.name}</h4>
                        <span className="font-bold text-coffee-700">${item.price.toFixed(2)}</span>
                      </div>
                      <span className="text-xs font-semibold px-2 py-1 bg-cream-100 text-coffee-600 rounded-md inline-block my-1">{item.category}</span>
                      <p className="text-sm text-coffee-500 line-clamp-1">{item.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={() => handleEditClick(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteMenuItem(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
