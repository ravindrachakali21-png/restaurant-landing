import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = ['Home', 'Menu', 'About', 'Offers', 'Reviews', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, dispatch } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur
      ${scrolled ? 'bg-white/90 shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
          <div className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center">
            <UtensilsCrossed size={18} className="text-white" />
          </div>
          <span className="font-display text-2xl font-bold text-charcoal">
            Sav<span className="text-amber-500">eur</span>
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-sm font-medium text-stone-600 hover:text-amber-500 transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_OPEN' })}
            className="relative p-2 rounded-full hover:bg-amber-50 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCart size={22} className="text-stone-700" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => scrollTo('Contact')}
            className="hidden md:block bg-amber-500 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-amber-600 transition-colors"
          >
            Reserve Table
          </button>

          {/* Mobile menu */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white/95 nav-blur px-4 pb-4 pt-2 flex flex-col gap-1 border-t border-stone-100">
          {navLinks.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left py-3 text-stone-700 font-medium border-b border-stone-50 hover:text-amber-500 transition-colors"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo('Contact')}
            className="mt-2 bg-amber-500 text-white py-3 rounded-full font-medium hover:bg-amber-600 transition-colors"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </nav>
  );
}
