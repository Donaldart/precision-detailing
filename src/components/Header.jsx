import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black px-6 lg:px-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img 
              src={logo} 
              alt="Detailing Hub Logo" 
              className="h-10 md:h-12 w-10 md:w-12 object-cover rounded-full border-2 border-white transition-transform duration-300 group-hover:scale-105" 
            />
          </div>
          <h2 className="text-lg md:text-xl font-display font-black tracking-tighter uppercase text-white italic">
            DETAILING <span className="text-white">HUB</span>
          </h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-xs font-bold text-white/70 hover:text-white transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/book"
            className="hidden sm:flex bg-white text-black px-6 py-2.5 rounded-full font-display font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white border border-white transition-all"
          >
            Book Now
          </Link>
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300 z-50">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-lg font-black text-white hover:text-white/70 transition-colors uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/book"
            className="flex items-center justify-center bg-white text-black py-4 rounded-full text-lg font-black uppercase tracking-widest hover:bg-black hover:text-white border border-white transition-all"
            onClick={() => setIsMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
