import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, Users, Star, Wifi, Car, Utensils, Coffee, Waves } from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    {
      url: '/entree.webp',
      title: 'Bienvenue à As Salam Resort',
      subtitle: 'L\'excellence de l\'hospitalité mauritanienne'
    },
    {
      url: '/piscine.webp',
      title: 'Luxe et Confort',
      subtitle: 'Des chambres élégantes pour votre séjour'
    },
    {
      url: '/chambre1.webp',
      title: 'Détente et Plaisir',
      subtitle: 'Profitez de nos installations premium'
    }
  ];

  const services = [
    { icon: Wifi, title: 'WiFi Gratuit', description: 'Connexion haute vitesse dans tout l\'hôtel' },
    { icon: Car, title: 'Navette Aéroport', description: 'Service de transport gratuit' },
    { icon: Utensils, title: 'Restaurant', description: 'Cuisine internationale et locale' },
    { icon: Coffee, title: 'Service Chambre', description: 'Disponible 24h/24' },
    { icon: Waves, title: 'Piscine', description: 'Piscine extérieure chauffée' },
    { icon: Users, title: 'Salles de Conférence', description: 'Équipements modernes pour vos événements' }
  ];

  const testimonials = [
    {
      name: 'Ahmed Ben Salim',
      role: 'Homme d\'affaires',
      comment: 'Un service exceptionnel et un confort incomparable. Je recommande vivement.',
      rating: 5
    },
    {
      name: 'Marie Dupont',
      role: 'Touriste',
      comment: 'Un séjour magnifique dans un cadre luxueux. Le personnel est très accueillant.',
      rating: 5
    },
    {
      name: 'Hassan Al-Rashid',
      role: 'Organisateur d\'événements',
      comment: 'Les salles de conférence sont parfaites et l\'équipe très professionnelle.',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <>
      {/* Hero Section with Slider */}
      <section className="relative h-screen overflow-hidden">
        <div className="relative h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div
                className="h-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${image.url})` }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-4xl px-4">
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {image.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 opacity-90">
                    {image.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/booking"
                      className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      Réserver Maintenant
                    </Link>
                    <Link
                      to="/rooms"
                      className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-navy-900 transition-all duration-200"
                    >
                      Découvrir nos Chambres
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? 'bg-gold-400' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Quick Booking Bar */}
      <section className="bg-white shadow-lg -mt-16 relative z-10 mx-4 rounded-lg overflow-hidden">
        <div className="max-w-6xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-2">Arrivée</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sand-500" size={18} />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-2">Départ</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sand-500" size={18} />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-2">Adultes</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sand-500" size={18} />
                <select className="w-full pl-10 pr-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent appearance-none">
                  <option>1 Adulte</option>
                  <option>2 Adultes</option>
                  <option>3 Adultes</option>
                  <option>4+ Adultes</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-2">Enfants</label>
              <select className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent">
                <option>0 Enfant</option>
                <option>1 Enfant</option>
                <option>2 Enfants</option>
                <option>3+ Enfants</option>
              </select>
            </div>
            <div>
              <Link
                to="/booking"
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-md hover:shadow-lg block text-center"
              >
                Vérifier Disponibilité
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-navy-900 mb-6">
                L'Excellence au Cœur de Nouakchott
              </h2>
              <p className="text-lg text-sand-700 leading-relaxed mb-6">
                L'Hôtel As Salam Resort incarne le raffinement et la tradition mauritanienne 
                dans un cadre moderne et luxueux. Situé au cœur de la capitale, notre établissement 
                offre une expérience unique alliant confort contemporain et hospitalité authentique.
              </p>
              <p className="text-sand-600 mb-8">
                Que vous soyez en voyage d'affaires ou en séjour touristique, notre équipe 
                dévouée s'engage à faire de votre passage un moment inoubliable.
              </p>
              <Link
                to="/about"
                className="inline-block bg-navy-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-navy-800 transition-colors duration-200"
              >
                En Savoir Plus
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Chambre de luxe"
                  className="w-full h-48 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
                />
                <img
                  src="https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Restaurant"
                  className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Piscine"
                  className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
                />
                <img
                  src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Lobby"
                  className="w-full h-48 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Nos Services</h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Découvrez une gamme complète de services conçus pour votre confort et votre satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-cream-50 p-6 rounded-xl hover:shadow-lg transition-all duration-200 group hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <service.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">{service.title}</h3>
                <p className="text-sand-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Ce Que Disent Nos Clients</h2>
            <p className="text-xl text-cream-200 max-w-2xl mx-auto">
              Découvrez les témoignages de nos clients satisfaits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl border border-white border-opacity-20"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-gold-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-cream-100 mb-4 italic">"{testimonial.comment}"</p>
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-cream-300 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à Vivre une Expérience Inoubliable ?
          </h2>
          <p className="text-xl text-gold-100 mb-8">
            Réservez dès maintenant et profitez de nos offres exclusives
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="bg-white text-gold-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-cream-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Réserver Maintenant
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gold-600 transition-all duration-200"
            >
              Nous Contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;