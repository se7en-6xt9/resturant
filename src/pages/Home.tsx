import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Coffee, Utensils, Clock } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop" 
            alt="Cafe Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/90 to-coffee-900/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-cream-50 leading-tight mb-6">
              Your Daily Dose of Happiness.
            </h1>
            <p className="text-lg md:text-xl text-cream-100/90 mb-8 font-light">
              We serve the finest artisanal coffee, fresh baked goods, and hearty meals in a cozy, welcoming atmosphere.
            </p>
            <div className="flex gap-4">
              <Link to="/menu" className="px-8 py-3 bg-coffee-300 text-coffee-900 rounded font-bold uppercase tracking-widest text-sm hover:bg-coffee-200 transition-colors flex items-center gap-2 shadow-lg shadow-coffee-300/20">
                Order Now <ArrowRight size={18} />
              </Link>
              <Link to="/gallery" className="px-8 py-3 bg-white/10 text-cream-50 border border-cream-200/20 rounded font-bold uppercase tracking-widest text-sm hover:bg-white/20 transition-colors">
                View Gallery
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Coffee, title: 'Premium Coffee', desc: 'Ethically sourced beans, perfectly roasted and brewed to perfection by our expert baristas.' },
              { icon: Utensils, title: 'Fresh Food', desc: 'Delicious snacks and meals prepared daily with locally sourced, fresh ingredients.' },
              { icon: Clock, title: 'Fast Service', desc: 'Order online and pick up in-store, or enjoy our comfortable seating area.' }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="text-center p-6 rounded-2xl bg-white border border-cream-200 shadow-sm"
              >
                <div className="inline-flex p-4 rounded-xl bg-cream-50 border border-cream-200 text-coffee-900 mb-6">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold text-coffee-900 mb-3">{feature.title}</h3>
                <p className="text-coffee-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Popular Items Preview could go here */}
    </div>
  );
}
