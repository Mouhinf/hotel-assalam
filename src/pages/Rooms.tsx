import React, { useState } from 'react';
import { Wifi, Coffee, Tv, Car, Users, Bed, Bath, Eye } from 'lucide-react';

const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const rooms = [
    {
      id: 1,
      name: 'Chambre Standard',
      price: 15000,
      currency: 'MRU',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      gallery: [
        'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
      ],
      description: 'Chambre confortable et élégante avec tous les équipements essentiels pour un séjour agréable.',
      size: 25,
      guests: 2,
      beds: '1 lit double',
      amenities: [
        'WiFi gratuit',
        'Télévision satellite',
        'Climatisation',
        'Minibar',
        'Salle de bain privée',
        'Service en chambre',
        'Balcon'
      ]
    },
    {
      id: 2,
      name: 'Chambre Deluxe',
      price: 25000,
      currency: 'MRU',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      gallery: [
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
      ],
      description: 'Chambre spacieuse avec vue sur la ville et équipements premium pour plus de confort.',
      size: 35,
      guests: 3,
      beds: '1 lit king-size',
      amenities: [
        'WiFi gratuit',
        'Télévision smart TV',
        'Climatisation',
        'Minibar premium',
        'Salle de bain avec baignoire',
        'Service en chambre 24h/24',
        'Balcon avec vue',
        'Bureau de travail',
        'Peignoirs et chaussons'
      ]
    },
    {
      id: 3,
      name: 'Suite Exécutive',
      price: 40000,
      currency: 'MRU',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      gallery: [
        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
      ],
      description: 'Suite luxueuse avec salon séparé, idéale pour les voyageurs d\'affaires et séjours prolongés.',
      size: 55,
      guests: 4,
      beds: '1 lit king-size + canapé-lit',
      amenities: [
        'WiFi gratuit haut débit',
        'Smart TV 55"',
        'Climatisation intelligente',
        'Minibar premium',
        'Salle de bain avec jacuzzi',
        'Service en chambre 24h/24',
        'Salon séparé',
        'Bureau exécutif',
        'Peignoirs et chaussons premium',
        'Machine à café Nespresso',
        'Accès au salon exécutif'
      ]
    },
    {
      id: 4,
      name: 'Suite Présidentielle',
      price: 75000,
      currency: 'MRU',
      image: 'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      gallery: [
        'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
        'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
      ],
      description: 'Le summum du luxe avec terrasse privée, salon et salle à manger séparés.',
      size: 85,
      guests: 6,
      beds: '1 lit king-size + 2 lits simples',
      amenities: [
        'WiFi gratuit très haut débit',
        'Smart TV 65" + TV secondaire',
        'Climatisation multi-zones',
        'Bar privé complet',
        'Salle de bain master avec spa',
        'Service de majordome 24h/24',
        'Terrasse privée',
        'Salon et salle à manger séparés',
        'Peignoirs et chaussons de luxe',
        'Machine à café professionnelle',
        'Accès VIP aux installations',
        'Service de conciergerie dédié'
      ]
    }
  ];

  const RoomModal = ({ room, onClose }: { room: any; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="text-2xl font-bold text-navy-900">{room.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {room.gallery.map((image: string, index: number) => (
              <img
                key={index}
                src={image}
                alt={`${room.name} ${index + 1}`}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xl font-semibold text-navy-900 mb-4">Description</h4>
              <p className="text-sand-600 mb-4">{room.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center text-sand-600">
                  <Bath size={20} className="mr-2" />
                  <span>{room.size}m²</span>
                </div>
                <div className="flex items-center text-sand-600">
                  <Users size={20} className="mr-2" />
                  <span>{room.guests} personnes</span>
                </div>
                <div className="flex items-center text-sand-600">
                  <Bed size={20} className="mr-2" />
                  <span>{room.beds}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-navy-900 mb-4">Équipements</h4>
              <ul className="space-y-2">
                {room.amenities.map((amenity: string, index: number) => (
                  <li key={index} className="flex items-center text-sand-600">
                    <div className="w-2 h-2 bg-gold-400 rounded-full mr-3"></div>
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t flex justify-between items-center">
            <div>
              <span className="text-3xl font-bold text-gold-600">{room.price.toLocaleString()}</span>
              <span className="text-sand-600 ml-2">{room.currency} / nuit</span>
            </div>
            <button className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200">
              Réserver Cette Chambre
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-navy-900 to-navy-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)'
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl font-bold mb-4">Nos Chambres</h1>
            <p className="text-xl opacity-90">
              Découvrez nos hébergements de prestige, conçus pour votre confort absolu
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <button
                    onClick={() => setSelectedRoom(room.id)}
                    className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-full hover:bg-white transition-colors duration-200"
                  >
                    <Eye size={20} className="text-navy-900" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-navy-900">{room.name}</h3>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gold-600">{room.price.toLocaleString()}</span>
                      <span className="text-sand-600 text-sm block">{room.currency} / nuit</span>
                    </div>
                  </div>

                  <p className="text-sand-600 mb-4">{room.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <Bath className="mx-auto text-gold-600 mb-2" size={24} />
                      <span className="text-sm text-sand-600">{room.size}m²</span>
                    </div>
                    <div className="text-center">
                      <Users className="mx-auto text-gold-600 mb-2" size={24} />
                      <span className="text-sm text-sand-600">{room.guests} pers.</span>
                    </div>
                    <div className="text-center">
                      <Bed className="mx-auto text-gold-600 mb-2" size={24} />
                      <span className="text-sm text-sand-600">{room.beds}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {room.amenities.slice(0, 4).map((amenity, index) => (
                      <div key={index} className="flex items-center text-sm text-sand-600">
                        <div className="w-1.5 h-1.5 bg-gold-400 rounded-full mr-2"></div>
                        {amenity}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedRoom(room.id)}
                      className="flex-1 border-2 border-gold-500 text-gold-600 px-4 py-2 rounded-lg font-semibold hover:bg-gold-50 transition-colors duration-200"
                    >
                      Voir Détails
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200">
                      Réserver
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Modal */}
      {selectedRoom && (
        <RoomModal
          room={rooms.find(r => r.id === selectedRoom)}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </div>
  );
};

export default Rooms;