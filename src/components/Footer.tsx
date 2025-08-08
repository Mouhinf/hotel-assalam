import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">AS</span>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-bold">As Salam Resort</h3>
                <p className="text-sm text-cream-300">Luxury • Comfort • Excellence</p>
              </div>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              Découvrez l'excellence de l'hospitalité mauritanienne dans un cadre luxueux 
              au cœur de Nouakchott.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">Liens Rapides</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-cream-300 hover:text-gold-400 transition-colors">À Propos</Link></li>
              <li><Link to="/rooms" className="text-cream-300 hover:text-gold-400 transition-colors">Nos Chambres</Link></li>
              <li><Link to="/services" className="text-cream-300 hover:text-gold-400 transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-cream-300 hover:text-gold-400 transition-colors">Galerie</Link></li>
              <li><Link to="/booking" className="text-cream-300 hover:text-gold-400 transition-colors">Réservation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-gold-400" />
                <span className="text-cream-300 text-sm">Avenue Kennedy, Nouakchott, Mauritanie</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-gold-400" />
                <span className="text-cream-300 text-sm">+222 34 34 74 74</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-gold-400" />
                <span className="text-cream-300 text-sm">contact@assalamresort.mr</span>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">Restez Connecté</h4>
            <div className="space-y-4">
              <div>
                <p className="text-cream-300 text-sm mb-2">Suivez-nous sur les réseaux sociaux</p>
                <div className="flex space-x-3">
                  <a href="#" className="text-cream-300 hover:text-gold-400 transition-colors">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="text-cream-300 hover:text-gold-400 transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="text-cream-300 hover:text-gold-400 transition-colors">
                    <Twitter size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-cream-300 text-sm">
              © 2025 Hôtel As Salam Resort. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="#" className="text-cream-300 hover:text-gold-400 text-sm transition-colors">
                Mentions Légales
              </Link>
              <Link to="#" className="text-cream-300 hover:text-gold-400 text-sm transition-colors">
                Politique de Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;