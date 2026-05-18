import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full overflow-hidden bg-coffee-900 flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop)' }}
      />
      <div className="absolute inset-0 z-0 bg-coffee-900/60 mix-blend-multiply" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-serif text-5xl md:text-8xl text-cream-50 font-bold mb-4 drop-shadow-lg">
            Brew Haven
          </h1>
          <p className="text-xl md:text-2xl text-cream-100 font-light mb-12 max-w-lg mx-auto">
            Experience the perfect blend of rich aromas and culinary delights.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/home')}
          className="px-8 py-4 bg-coffee-300 text-coffee-900 rounded font-bold uppercase tracking-widest text-sm hover:bg-coffee-200 transition-colors shadow-lg shadow-coffee-300/20"
        >
          Enter Website
        </motion.button>
      </div>
    </div>
  );
}
