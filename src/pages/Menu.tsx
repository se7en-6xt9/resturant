import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus } from 'lucide-react';
import { useStore, Category } from '../store/useStore';

const categories: (Category | 'All')[] = ['All', 'Coffee', 'Drinks', 'Snacks', 'Meals'];

export function Menu() {
  const { menuItems, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4">Our Menu</h1>
          <p className="text-lg text-coffee-800/70 max-w-2xl mx-auto">
            Discover our carefully curated selection of drinks and bites, made fresh every day.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors shadow-sm ${
                  activeCategory === cat
                    ? 'bg-coffee-900 text-cream-50'
                    : 'bg-white text-coffee-700 hover:bg-cream-100 border border-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-cream-200 bg-cream-100 focus:outline-none focus:ring-2 focus:ring-coffee-400 placeholder:text-coffee-400 text-coffee-900"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400" size={18} />
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-cream-200 flex gap-4 group hover:bg-cream-50 transition-colors"
              >
                <div className="w-32 h-32 bg-cream-50 rounded-xl flex-shrink-0 overflow-hidden border border-cream-200">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg font-bold text-coffee-900">{item.name}</h3>
                      <span className="text-coffee-300 font-bold">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-coffee-500 mt-1 leading-snug line-clamp-3">{item.description}</p>
                  </div>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-2 bg-coffee-900 text-white text-xs py-2 px-4 rounded hover:bg-coffee-700 uppercase font-bold tracking-wider self-start"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-coffee-500">
            No items found matching your criteria.
          </div>
        )}

      </div>
    </div>
  );
}
