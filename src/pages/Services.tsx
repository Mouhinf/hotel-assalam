import React from 'react';
import { Utensils, Waves, Users, Car, Coffee, Wifi, Dumbbell, Space as Spa } from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      id: 1,
      icon: Utensils,
      title: 'Restaurant Gourmet',
      description: 'Cuisine internationale et spécialités mauritaniennes dans un cadre raffiné',
      image: '/restaurant1.webp',
      details: [
        'Cuisine internationale et locale',
        'Chef expérimenté',
        'Terrasse avec vue panoramique',
        'Service de room service 24h/24',
        'Menu végétarien et halal',
        'Cave à vin sélectionnée'
      ],
      hours: 'Ouvert tous les jours : 6h00 - 23h00'
    },
    {
      id: 2,
      icon: Waves,
      title: 'Piscine & Détente',
      description: 'Piscine extérieure chauffée avec espace détente et bar aquatique',
      image: '/piscine.webp',
      details: [
        'Piscine chauffée toute l\'année',
        'Bar aquatique',
        'Transats et parasols',
        'Service de serviettes',
        'Espace enfants sécurisé',
        'Douches extérieures'
      ],
      hours: 'Ouvert tous les jours : 6h00 - 22h00'
    },
    {
      id: 3,
      icon: Users,
      title: 'Salles de Conférence',
      description: 'Espaces modulables équipés des dernières technologies pour vos événements',
      image: '/conf.webp',
      details: [
        '3 salles de conférence modulables',
        'Capacité de 20 à 200 personnes',
        'Équipement audiovisuel moderne',
        'WiFi haut débit',
        'Service traiteur personnalisé',
        'Support technique dédié'
      ],
      hours: 'Disponible 24h/24 sur réservation'
    },
    {
      id: 4,
      icon: Car,
      title: 'Transport & Navette',
      description: 'Service de navette aéroport et location de véhicules avec chauffeur',
      image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      details: [
        'Navette aéroport gratuite',
        'Location de véhicules avec chauffeur',
        'Service de taxi sur demande',
        'Transferts vers sites touristiques',
        'Véhicules climatisés',
        'Chauffeurs expérimentés'
      ],
      hours: 'Service 24h/24'
    }
  ];

  const additionalServices = [
    {
      icon: Coffee,
      title: 'Service en Chambre',
      description: 'Disponible 24h/24 pour votre confort'
    },
    {
      icon: Wifi,
      title: 'WiFi Gratuit',
      description: 'Internet haut débit dans tout l\'hôtel'
    },
    {
      icon: Dumbbell,
      title: 'Salle de Fitness',
      description: 'Équipements modernes pour rester en forme'
    },
    {
      icon: Spa,
      title: 'Services de Bien-être',
      description: 'Massages et soins sur rendez-vous'
    }
  ];

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-navy-900 to-navy-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)'
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl font-bold mb-4">Nos Services</h1>
            <p className="text-xl opacity-90">
              Une gamme complète de services pour enrichir votre séjour
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Services Principaux</h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Découvrez nos installations et services conçus pour votre satisfaction
            </p>
          </div>

          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col lg:flex-row gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="lg:w-1/2">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-96 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200"
                  />
                </div>
                <div className="lg:w-1/2 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                      <service.icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-3xl font-bold text-navy-900">{service.title}</h3>
                  </div>
                  
                  <p className="text-lg text-sand-700 leading-relaxed">{service.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                        <span className="text-sand-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-cream-100 p-4 rounded-lg">
                    <p className="text-navy-900 font-semibold">{service.hours}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Services Complémentaires</h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Des services additionnels pour rendre votre séjour encore plus agréable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="text-center bg-cream-50 p-8 rounded-xl hover:shadow-lg transition-all duration-200 group hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                  <service.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-4">{service.title}</h3>
                <p className="text-sand-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Services */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Services Business</h2>
            <p className="text-xl text-cream-200 max-w-2xl mx-auto">
              Des solutions professionnelles pour vos besoins d'affaires
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl border border-white border-opacity-20">
              <h3 className="text-xl font-semibold mb-4">Centre d'Affaires</h3>
              <ul className="space-y-2 text-cream-200">
                <li>• Ordinateurs et imprimantes</li>
                <li>• Service de secrétariat</li>
                <li>• Photocopies et télécopie</li>
                <li>• Accès Internet haute vitesse</li>
              </ul>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl border border-white border-opacity-20">
              <h3 className="text-xl font-semibold mb-4">Événements</h3>
              <ul className="space-y-2 text-cream-200">
                <li>• Organisation de conférences</li>
                <li>• Mariages et réceptions</li>
                <li>• Séminaires d'entreprise</li>
                <li>• Service traiteur personnalisé</li>
              </ul>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl border border-white border-opacity-20">
              <h3 className="text-xl font-semibold mb-4">Conciergerie</h3>
              <ul className="space-y-2 text-cream-200">
                <li>• Réservations restaurants</li>
                <li>• Visites touristiques</li>
                <li>• Billets d'avion</li>
                <li>• Assistance 24h/24</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Besoin d'un Service Particulier ?
          </h2>
          <p className="text-xl text-gold-100 mb-8">
            Notre équipe est à votre disposition pour répondre à tous vos besoins spécifiques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+22245253040"
              className="bg-white text-gold-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-cream-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Appelez-nous
            </a>
            <a
              href="mailto:contact@assalamresort.mr"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gold-600 transition-all duration-200"
            >
              Nous Écrire
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;