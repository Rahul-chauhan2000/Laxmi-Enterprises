import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown, MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { categories } from '../data/servicesData.jsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and dropdown on navigation
  useEffect(() => {
    setIsOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'ID Card', href: '/id-card-generator', isLink: true },
    { name: 'About', href: '/#about' },
    { name: 'Why Us', href: '/#why-us' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleLinkClick = (e, href, isLink) => {
    if (isLink) return;
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }
  };

  return (
    <nav className={'relative w-full z-50 bg-white shadow-md py-4'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="shrink-0 flex items-center group">
            <span className="text-2xl font-bold font-poppins text-primary group-hover:scale-105 transition-transform">Laxmi<span className="text-secondary">Enterprises</span></span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary px-3 py-2 text-sm font-semibold transition-colors">Home</Link>

            {/* Services Dropdown */}
            <div className="relative group/services">
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center gap-1 text-gray-700 hover:text-primary px-3 py-2 text-sm font-semibold transition-colors focus:outline-none"
              >
                Services <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top ${isServicesOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/category/${cat.toLowerCase()}`}
                    className="block px-6 py-3 text-sm text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors font-semibold"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.slice(1).map((link) => (
              link.isLink ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-700 hover:text-primary px-3 py-2 text-sm font-semibold transition-colors"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-gray-700 hover:text-primary px-3 py-2 text-sm font-semibold transition-colors"
                >
                  {link.name}
                </a>
              )
            ))}
            
            <a href="tel:9540205012" className="btn-primary flex items-center gap-2 text-sm">
              <Phone size={16} /> Call Now
            </a>
          </div>
          
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0 overflow-hidden'} bg-white shadow-2xl px-6`}>
        <div className="flex flex-col space-y-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 font-bold py-2 border-b border-gray-50">Home</Link>

          <div className="py-2 border-b border-gray-50">
            <button 
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="flex items-center justify-between w-full text-gray-700 font-bold"
            >
              Services <ChevronDown size={18} className={isServicesOpen ? 'rotate-180' : ''} />
            </button>
            <div className={`mt-2 ml-4 flex flex-col space-y-3 transition-all ${isServicesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat.toLowerCase()}`}
                  className="text-gray-600 hover:text-primary py-1 font-semibold"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(1).map((link) => (
            link.isLink ? (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-700 font-bold py-2 border-b border-gray-50"
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-gray-700 font-bold py-2 border-b border-gray-50"
              >
                {link.name}
              </a>
            )
          ))}
          <a href="tel:9540205012" className="flex items-center gap-2 text-primary font-bold py-2">
            <Phone size={20} /> Call Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
