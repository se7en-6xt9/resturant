import { Link } from 'react-router';
import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-cream-200 text-coffee-500 text-[10px] font-bold uppercase tracking-widest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Link to="/home" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-coffee-300 rounded-full flex items-center justify-center">
                <span className="text-coffee-900 font-bold text-lg">B</span>
              </div>
              <span className="font-serif text-xl font-bold text-coffee-900 normal-case">Brew Haven</span>
            </Link>
            <p className="leading-snug normal-case">
              Crafting perfect moments, one cup at a time. The finest coffee and culinary delights await you.
            </p>
            <div className="flex space-x-4 pt-2 text-coffee-700">
              <a href="#" className="hover:text-coffee-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-coffee-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-coffee-300 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-coffee-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/home" className="hover:text-coffee-900 transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-coffee-900 transition-colors">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-coffee-900 transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-coffee-900 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-coffee-900 mb-4">Contact Info</h3>
            <ul className="space-y-2 text-coffee-700">
              <li className="normal-case font-medium">123 Coffee Street, Beanville</li>
              <li className="normal-case font-medium">New York, NY 10001</li>
              <li className="pt-2">Phone: 939XXXXX83</li>
              <li className="normal-case font-medium">Email: hello@brewhaven.cafe</li>
            </ul>
          </div>

          <div>
            <h3 className="text-coffee-900 mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-coffee-700">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>7am - 9pm</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>8am - 10pm</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>8am - 8pm</span></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-cream-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-coffee-500">
          <p>© {new Date().getFullYear()} Brew Haven Co. All rights reserved.</p>
          <Link to="/admin" className="hover:text-coffee-900 transition-colors mt-4 md:mt-0">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}
