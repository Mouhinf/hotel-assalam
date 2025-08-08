import React, { useState } from 'react';
import { Calendar, Users, CreditCard, Check, AlertCircle } from 'lucide-react';

const Booking = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    roomType: '',
    guestInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      nationality: '',
      specialRequests: ''
    }
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const roomTypes = [
    {
      id: 'standard',
      name: 'Chambre Standard',
      price: 15000,
      description: 'Chambre confortable avec équipements essentiels',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      features: ['WiFi gratuit', 'Télévision satellite', 'Climatisation', 'Minibar']
    },
    {
      id: 'deluxe',
      name: 'Chambre Deluxe',
      price: 25000,
      description: 'Chambre spacieuse avec vue sur la ville',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      features: ['WiFi gratuit', 'Smart TV', 'Climatisation', 'Minibar premium', 'Balcon avec vue']
    },
    {
      id: 'executive',
      name: 'Suite Exécutive',
      price: 40000,
      description: 'Suite luxueuse avec salon séparé',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      features: ['WiFi haut débit', 'Smart TV 55"', 'Salon séparé', 'Machine à café', 'Accès salon exécutif']
    },
    {
      id: 'presidential',
      name: 'Suite Présidentielle',
      price: 75000,
      description: 'Le summum du luxe avec terrasse privée',
      image: 'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      features: ['Service de majordome', 'Terrasse privée', 'Salon et salle à manger', 'Bar privé', 'Service de conciergerie']
    }
  ];

  const handleInputChange = (section: string, field: string, value: any) => {
    if (section === 'guestInfo') {
      setBookingData({
        ...bookingData,
        guestInfo: {
          ...bookingData.guestInfo,
          [field]: value
        }
      });
    } else {
      setBookingData({
        ...bookingData,
        [field]: value
      });
    }
  };

  const calculateNights = () => {
    if (bookingData.checkIn && bookingData.checkOut) {
      const checkIn = new Date(bookingData.checkIn);
      const checkOut = new Date(bookingData.checkOut);
      const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const getSelectedRoom = () => {
    return roomTypes.find(room => room.id === bookingData.roomType);
  };

  const calculateTotal = () => {
    const selectedRoom = getSelectedRoom();
    const nights = calculateNights();
    if (selectedRoom && nights > 0) {
      return selectedRoom.price * nights;
    }
    return 0;
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const submitBooking = async () => {
    setIsSubmitting(true);
    // Simulate booking submission
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsSubmitting(false);
    setBookingComplete(true);
  };

  const steps = [
    { number: 1, title: 'Dates & Occupants', icon: Calendar },
    { number: 2, title: 'Sélection Chambre', icon: Users },
    { number: 3, title: 'Informations', icon: AlertCircle },
    { number: 4, title: 'Confirmation', icon: Check }
  ];

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white p-12 rounded-xl shadow-lg text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-green-600" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-navy-900 mb-4">Réservation Confirmée !</h1>
            <p className="text-lg text-sand-600 mb-6">
              Votre réservation a été enregistrée avec succès. Vous recevrez un email de confirmation 
              dans les prochaines minutes à l'adresse : <strong>{bookingData.guestInfo.email}</strong>
            </p>
            <div className="bg-cream-50 p-6 rounded-lg mb-8">
              <h3 className="text-lg font-semibold text-navy-900 mb-4">Détails de votre réservation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-sand-600">Chambre:</span>
                  <span className="ml-2 font-medium">{getSelectedRoom()?.name}</span>
                </div>
                <div>
                  <span className="text-sand-600">Dates:</span>
                  <span className="ml-2 font-medium">{bookingData.checkIn} - {bookingData.checkOut}</span>
                </div>
                <div>
                  <span className="text-sand-600">Occupants:</span>
                  <span className="ml-2 font-medium">{bookingData.adults} adulte(s), {bookingData.children} enfant(s)</span>
                </div>
                <div>
                  <span className="text-sand-600">Total:</span>
                  <span className="ml-2 font-medium text-gold-600">{calculateTotal().toLocaleString()} MRU</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.print()}
                className="bg-navy-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-800 transition-colors"
              >
                Imprimer la Confirmation
              </button>
              <button
                onClick={() => {
                  setBookingComplete(false);
                  setCurrentStep(1);
                  setBookingData({
                    checkIn: '',
                    checkOut: '',
                    adults: 1,
                    children: 0,
                    roomType: '',
                    guestInfo: {
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      nationality: '',
                      specialRequests: ''
                    }
                  });
                }}
                className="border-2 border-navy-900 text-navy-900 px-6 py-3 rounded-lg font-medium hover:bg-navy-50 transition-colors"
              >
                Nouvelle Réservation
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-navy-900 mb-4">Réservation en Ligne</h1>
          <p className="text-xl text-sand-600">Réservez votre séjour en quelques clics</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    currentStep >= step.number
                      ? 'bg-gold-500 text-white'
                      : 'bg-sand-200 text-sand-500'
                  }`}
                >
                  <step.icon size={20} />
                </div>
                <span
                  className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-gold-600' : 'text-sand-500'
                  }`}
                >
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={`hidden md:block absolute h-0.5 w-20 mt-6 ${
                      currentStep > step.number ? 'bg-gold-500' : 'bg-sand-200'
                    }`}
                    style={{ left: `${index * 25 + 12.5}%` }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Step 1: Dates & Guests */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Dates et Nombre d'Occupants</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Date d'arrivée
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => handleInputChange('', 'checkIn', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Date de départ
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => handleInputChange('', 'checkOut', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Nombre d'adultes
                  </label>
                  <select
                    value={bookingData.adults}
                    onChange={(e) => handleInputChange('', 'adults', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} adulte{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Nombre d'enfants
                  </label>
                  <select
                    value={bookingData.children}
                    onChange={(e) => handleInputChange('', 'children', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  >
                    {[0, 1, 2, 3, 4].map(num => (
                      <option key={num} value={num}>{num} enfant{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
              {bookingData.checkIn && bookingData.checkOut && (
                <div className="bg-cream-50 p-4 rounded-lg mb-8">
                  <p className="text-navy-900 font-medium">
                    Durée du séjour : {calculateNights()} nuit{calculateNights() > 1 ? 's' : ''}
                  </p>
                </div>
              )}
              <div className="flex justify-end">
                <button
                  onClick={nextStep}
                  disabled={!bookingData.checkIn || !bookingData.checkOut}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200 disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Room Selection */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Choisissez votre Chambre</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {roomTypes.map((room) => (
                  <div
                    key={room.id}
                    className={`border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                      bookingData.roomType === room.id
                        ? 'border-gold-500 bg-gold-50'
                        : 'border-sand-200 hover:border-gold-300'
                    }`}
                    onClick={() => handleInputChange('', 'roomType', room.id)}
                  >
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-navy-900">{room.name}</h3>
                      <div className="text-right">
                        <span className="text-xl font-bold text-gold-600">{room.price.toLocaleString()}</span>
                        <span className="text-sand-600 text-sm block">MRU / nuit</span>
                      </div>
                    </div>
                    <p className="text-sand-600 text-sm mb-3">{room.description}</p>
                    <div className="space-y-1">
                      {room.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-sand-600">
                          <div className="w-1.5 h-1.5 bg-gold-400 rounded-full mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {bookingData.roomType && (
                <div className="bg-cream-50 p-4 rounded-lg mb-8">
                  <p className="text-navy-900 font-medium">
                    Total estimé : {calculateTotal().toLocaleString()} MRU pour {calculateNights()} nuit{calculateNights() > 1 ? 's' : ''}
                  </p>
                </div>
              )}
              <div className="flex justify-between">
                <button
                  onClick={prevStep}
                  className="border-2 border-sand-300 text-sand-600 px-8 py-3 rounded-lg font-semibold hover:bg-sand-50 transition-colors"
                >
                  Précédent
                </button>
                <button
                  onClick={nextStep}
                  disabled={!bookingData.roomType}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200 disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Guest Information */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Informations du Client</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    value={bookingData.guestInfo.firstName}
                    onChange={(e) => handleInputChange('guestInfo', 'firstName', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Nom de famille *
                  </label>
                  <input
                    type="text"
                    value={bookingData.guestInfo.lastName}
                    onChange={(e) => handleInputChange('guestInfo', 'lastName', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={bookingData.guestInfo.email}
                    onChange={(e) => handleInputChange('guestInfo', 'email', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={bookingData.guestInfo.phone}
                    onChange={(e) => handleInputChange('guestInfo', 'phone', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Nationalité
                  </label>
                  <input
                    type="text"
                    value={bookingData.guestInfo.nationality}
                    onChange={(e) => handleInputChange('guestInfo', 'nationality', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    placeholder="Ex: Mauritanienne"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Demandes spéciales
                  </label>
                  <textarea
                    value={bookingData.guestInfo.specialRequests}
                    onChange={(e) => handleInputChange('guestInfo', 'specialRequests', e.target.value)}
                    className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
                    rows={4}
                    placeholder="Allergies alimentaires, préférences de chambre, etc."
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <button
                  onClick={prevStep}
                  className="border-2 border-sand-300 text-sand-600 px-8 py-3 rounded-lg font-semibold hover:bg-sand-50 transition-colors"
                >
                  Précédent
                </button>
                <button
                  onClick={nextStep}
                  disabled={!bookingData.guestInfo.firstName || !bookingData.guestInfo.lastName || !bookingData.guestInfo.email || !bookingData.guestInfo.phone}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200 disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Confirmation de Réservation</h2>
              
              {/* Booking Summary */}
              <div className="bg-cream-50 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">Résumé de votre réservation</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sand-600">Chambre:</span>
                    <span className="ml-2 font-medium">{getSelectedRoom()?.name}</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Dates:</span>
                    <span className="ml-2 font-medium">{bookingData.checkIn} - {bookingData.checkOut}</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Durée:</span>
                    <span className="ml-2 font-medium">{calculateNights()} nuit{calculateNights() > 1 ? 's' : ''}</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Occupants:</span>
                    <span className="ml-2 font-medium">{bookingData.adults} adulte(s), {bookingData.children} enfant(s)</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Prix par nuit:</span>
                    <span className="ml-2 font-medium">{getSelectedRoom()?.price.toLocaleString()} MRU</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Total:</span>
                    <span className="ml-2 font-bold text-gold-600 text-lg">{calculateTotal().toLocaleString()} MRU</span>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="bg-white border border-sand-200 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">Informations du client principal</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sand-600">Nom:</span>
                    <span className="ml-2 font-medium">{bookingData.guestInfo.firstName} {bookingData.guestInfo.lastName}</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Email:</span>
                    <span className="ml-2 font-medium">{bookingData.guestInfo.email}</span>
                  </div>
                  <div>
                    <span className="text-sand-600">Téléphone:</span>
                    <span className="ml-2 font-medium">{bookingData.guestInfo.phone}</span>
                  </div>
                  {bookingData.guestInfo.nationality && (
                    <div>
                      <span className="text-sand-600">Nationalité:</span>
                      <span className="ml-2 font-medium">{bookingData.guestInfo.nationality}</span>
                    </div>
                  )}
                </div>
                {bookingData.guestInfo.specialRequests && (
                  <div className="mt-4">
                    <span className="text-sand-600">Demandes spéciales:</span>
                    <p className="mt-1 text-navy-900">{bookingData.guestInfo.specialRequests}</p>
                  </div>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="mb-8">
                <div className="flex items-start space-x-2">
                  <input type="checkbox" id="terms" className="mt-1" required />
                  <label htmlFor="terms" className="text-sm text-sand-600">
                    J'accepte les <a href="#" className="text-gold-600 hover:underline">conditions générales</a> et la 
                    <a href="#" className="text-gold-600 hover:underline ml-1">politique de confidentialité</a> de l'hôtel.
                  </label>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={prevStep}
                  className="border-2 border-sand-300 text-sand-600 px-8 py-3 rounded-lg font-semibold hover:bg-sand-50 transition-colors"
                >
                  Précédent
                </button>
                <button
                  onClick={submitBooking}
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Confirmation en cours...
                    </>
                  ) : (
                    <>
                      <CreditCard size={20} />
                      Confirmer la Réservation
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;