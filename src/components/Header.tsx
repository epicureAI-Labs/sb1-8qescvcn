import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Stethoscope } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/procedures', label: 'Surgical Procedures' },
    { path: '/about', label: 'About' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Stethoscope className="h-8 w-8 text-emerald-600" />
            <span className="text-xl font-bold text-slate-800">Dr. Ahmed Habib</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-emerald-600 border-b-2 border-emerald-600'
                    : 'text-slate-700 hover:text-emerald-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/booking">
<button className="border-2 border-[#27AE60] bg-[#27AE60] text-white px-4 py-2 rounded-lg font-semibold hover:bg-slate-700 hover:border-slate-700 hover:text-white transition-all duration-300 text-sm">



                Book Now
              </button>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-slate-700 hover:text-emerald-600"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-emerald-600 bg-emerald-50 rounded-md'
                      : 'text-slate-700 hover:text-emerald-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/booking" onClick={() => setIsMenuOpen(false)}>
               <button className="border-2 border-[#27AE60] bg-[#27AE60] text-white px-4 py-2 rounded-lg font-semibold hover:bg-slate-700 hover:border-slate-700 hover:text-white transition-all duration-300 text-sm">

                  Book Now
                </button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;