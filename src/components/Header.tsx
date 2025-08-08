import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'À Propos', href: '/about' },
    { name: 'Chambres', href: '/rooms' },
    { name: 'Services', href: '/services' },
    { name: 'Galerie', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-navy-900 text-cream-100 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={16} />
              <span>+222 34 34 74 74</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16} />
              <span>contact@assalamresort.mr</span>
            </div>
          </div>
          <div className="hidden md:block">
            <select className="bg-transparent border-none text-cream-100 focus:outline-none">
              <option value="fr" className="text-navy-900">Français</option>
              <option value="en" className="text-navy-900">English</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">AS</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-navy-900">As Salam Resort</h1>
                <p className="text-sm text-sand-600">Nouakchott, Mauritanie</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-gold-600 border-b-2 border-gold-600'
                      : 'text-navy-700 hover:text-gold-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/booking"
                className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-2 rounded-full font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Réserver
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-navy-700 hover:text-gold-600 hover:bg-cream-50"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-colors ${
                    isActive(item.href)
                      ? 'text-gold-600 bg-cream-50'
                      : 'text-navy-700 hover:text-gold-600 hover:bg-cream-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-2 rounded-full font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-md mt-4"
              >
                Réserver
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;