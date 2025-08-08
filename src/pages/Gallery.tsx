import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Toutes les photos' },
    { id: 'rooms', name: 'Chambres' },
    { id: 'restaurant', name: 'Restaurant' },
    { id: 'facilities', name: 'Installations' },
    { id: 'exterior', name: 'Extérieur' }
  ];

  const images = [
    {
      id: 1,
      src: '/facade.webp',
      category: 'exterior',
      title: 'Façade de l\'hôtel',
      description: 'Vue d\'ensemble de l\'entrée principale de l\'As Salam Resort'
    },
    {
      id: 2,
      src: '/cstandar.webp',
      category: 'rooms',
      title: 'Chambre Standard',
      description: 'Chambre élégante avec tout le confort moderne'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'rooms',
      title: 'Chambre Deluxe',
      description: 'Espace spacieux avec vue panoramique'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'restaurant',
      title: 'Restaurant principal',
      description: 'Salle de restaurant avec ambiance chaleureuse'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'facilities',
      title: 'Piscine',
      description: 'Piscine extérieure chauffée avec bar aquatique'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'facilities',
      title: 'Lobby',
      description: 'Hall d\'accueil avec décoration raffinée'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'rooms',
      title: 'Suite Exécutive',
      description: 'Suite luxueuse avec salon séparé'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'rooms',
      title: 'Suite Présidentielle',
      description: 'Le summum du luxe et du raffinement'
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'rooms',
      title: 'Salle de bain',
      description: 'Salle de bain moderne avec équipements premium'
    },
    {
      id: 10,
      src: 'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'facilities',
      title: 'Salon VIP',
      description: 'Espace détente exclusif pour nos clients privilégiés'
    },
    {
      id: 11,
      src: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'restaurant',
      title: 'Bar lounge',
      description: 'Bar élégant pour vos moments de détente'
    },
    {
      id: 12,
      src: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      category: 'facilities',
      title: 'Salle de conférence',
      description: 'Espace moderne pour vos événements professionnels'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    const imageIndex = images.findIndex(img => img.id === filteredImages[index].id);
    setSelectedImage(imageIndex);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-navy-900 to-navy-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)'
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl font-bold mb-4">Galerie Photo</h1>
            <p className="text-xl opacity-90">
              Découvrez l'élégance et le raffinement de l'As Salam Resort
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-md'
                    : 'bg-cream-100 text-navy-700 hover:bg-cream-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <h3 className="font-semibold text-lg">{image.title}</h3>
                    <p className="text-sm text-cream-200">{image.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            >
              <X size={24} />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <img
              src={images[selectedImage].src}
              alt={images[selectedImage].title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />

            {/* Image info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
              <h3 className="text-white text-xl font-semibold mb-2">
                {images[selectedImage].title}
              </h3>
              <p className="text-cream-200">
                {images[selectedImage].description}
              </p>
            </div>

            {/* Image counter */}
            <div className="absolute top-4 left-4 bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">
              {selectedImage + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;