import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Phone, Facebook, Instagram, Youtube, ChevronDown } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-qlink-red font-bold' : 'text-gray-800 hover:text-qlink-red';

  const NavLink = ({ to, label }: { to: string, label: string }) => (
    <Link 
      to={to} 
      className={`block py-2 px-4 ${isActive(to)} transition-colors`}
      onClick={() => setIsMenuOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Bar */}
      <div className="bg-qlink-dark text-white text-xs py-2 px-4 hidden md:flex justify-between items-center">
        <div className="flex space-x-4">
          <span className="flex items-center gap-1"><MapPin size={12} /> Lagos, Nigeria</span>
          <span className="flex items-center gap-1"><Phone size={12} /> +234 800 QLINK NG</span>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-qlink-red">Dealer Portal</a>
          <a href="#" className="hover:text-qlink-red">Careers</a>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-qlink-red text-white font-black text-2xl px-2 py-1 italic transform -skew-x-12">
                QLINK
              </div>
              <span className="text-sm font-bold tracking-widest text-gray-500 hidden sm:block">MOTORS</span>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-6 items-center font-medium text-sm">
              <NavLink to="/" label="Home" />
              <div className="relative group">
                <button className="flex items-center gap-1 py-2 px-4 text-gray-800 hover:text-qlink-red">
                  Motorcycles <ChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-b-lg py-2 hidden group-hover:block border-t-2 border-qlink-red">
                  <Link to="/products?cat=200cc Series" className="block px-4 py-2 hover:bg-gray-50">200cc Series</Link>
                  <Link to="/products?cat=150cc Series" className="block px-4 py-2 hover:bg-gray-50">150cc Series</Link>
                  <Link to="/products?cat=125cc Series" className="block px-4 py-2 hover:bg-gray-50">125cc Series</Link>
                  <Link to="/products?cat=Tricycles" className="block px-4 py-2 hover:bg-gray-50">Tricycles</Link>
                </div>
              </div>
              <NavLink to="/about" label="About Us" />
              <NavLink to="/dealers" label="Find a Dealer" />
              <NavLink to="/support" label="Support" />
              <NavLink to="/news" label="News" />
              <Link 
                to="/contact" 
                className="bg-qlink-red text-white px-5 py-2 rounded font-semibold hover:bg-red-700 transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <button className="md:hidden text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <NavLink to="/" label="Home" />
              <NavLink to="/products" label="All Motorcycles" />
              <NavLink to="/about" label="About QLINK" />
              <NavLink to="/dealers" label="Find a Dealer" />
              <NavLink to="/support" label="Service & Warranty" />
              <NavLink to="/news" label="News & Events" />
              <NavLink to="/contact" label="Contact Us" />
            </div>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-qlink-dark text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="bg-qlink-red text-white font-black text-2xl px-2 py-1 italic transform -skew-x-12 w-max mb-4">
                QLINK
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Engineered for Nigeria. Built to last. QLINK provides reliable transportation solutions for business and personal use across the nation.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-qlink-red transition-colors"><Facebook size={18} /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-qlink-red transition-colors"><Instagram size={18} /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-qlink-red transition-colors"><Youtube size={18} /></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4 border-l-4 border-qlink-red pl-2">Quick Links</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><Link to="/products" className="hover:text-white">Our Motorcycles</Link></li>
                <li><Link to="/dealers" className="hover:text-white">Dealer Locator</Link></li>
                <li><Link to="/about" className="hover:text-white">About QASA Group</Link></li>
                <li><Link to="/news" className="hover:text-white">Latest News</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 border-l-4 border-qlink-red pl-2">Support</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><Link to="/support" className="hover:text-white">Warranty Policy</Link></li>
                <li><Link to="/support" className="hover:text-white">Spare Parts</Link></li>
                <li><Link to="/support" className="hover:text-white">Owner's Manuals</Link></li>
                <li><Link to="/support" className="hover:text-white">Safety Tips</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 border-l-4 border-qlink-red pl-2">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-4">Subscribe for latest updates and offers.</p>
              <form className="flex flex-col space-y-2">
                <input type="email" placeholder="Your email address" className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded focus:outline-none focus:border-qlink-red" />
                <button className="bg-qlink-red text-white font-bold py-2 rounded hover:bg-red-700 transition-colors">SUBSCRIBE</button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} QLINK Nigeria. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};