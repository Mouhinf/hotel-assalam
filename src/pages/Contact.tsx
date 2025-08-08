import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      details: ['Avenue Kennedy', 'Nouakchott, Mauritanie'],
      color: 'text-red-500'
    },
    {
      icon: Phone,
      title: 'Téléphone',
      details: ['+222 34 34 74 74', '+222 45 25 30 41'],
      color: 'text-green-500'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['contact@assalamresort.mr', 'reservation@assalamresort.mr'],
      color: 'text-blue-500'
    },
    {
      icon: Clock,
      title: 'Horaires',
      details: ['Réception 24h/24', 'Restaurant: 6h00 - 23h00'],
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-br from-navy-900 to-navy-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)'
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl font-bold mb-4">Nous Contacter</h1>
            <p className="text-xl opacity-90">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className={`w-12 h-12 ${info.color} bg-opacity-10 rounded-full flex items-center justify-center mb-4`}>
                  <info.icon className={info.color} size={24} />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sand-600">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Envoyez-nous un message</h2>
              
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-green-600" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-green-600 mb-2">Message envoyé !</h3>
                  <p className="text-sand-600">Nous vous répondrons dans les plus brefs délais.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-gold-600 hover:text-gold-700 font-medium"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-navy-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-navy-700 mb-2">
                        Sujet *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="reservation">Réservation</option>
                        <option value="information">Demande d'information</option>
                        <option value="evenement">Organisation d'événement</option>
                        <option value="plainte">Réclamation</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-sand-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
                      placeholder="Décrivez votre demande en détail..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-sand-200 to-sand-300 flex items-center justify-center">
                  <div className="text-center text-sand-600">
                    <MapPin size={48} className="mx-auto mb-4" />
                    <p className="text-lg font-medium">Carte Google Maps</p>
                    <p className="text-sm">Avenue Kennedy, Nouakchott</p>
                  </div>
                </div>
              </div>

              {/* Additional Contact Info */}
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Informations Pratiques</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-navy-700 mb-2">Réservations</h4>
                    <p className="text-sand-600">Notre équipe de réservation est disponible 24h/24 pour vous assister dans vos demandes de réservation et modifications.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-700 mb-2">Service Clientèle</h4>
                    <p className="text-sand-600">Pour toute question concernant votre séjour, nos services ou nos installations, n'hésitez pas à nous contacter.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-700 mb-2">Événements</h4>
                    <p className="text-sand-600">Notre équipe événementielle vous accompagne dans l'organisation de vos conférences, mariages et réceptions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Questions Fréquentes</h2>
            <p className="text-xl text-sand-600">
              Trouvez rapidement les réponses à vos questions les plus courantes
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Quelles sont les conditions d'annulation ?",
                answer: "Vous pouvez annuler gratuitement jusqu'à 24h avant votre arrivée. Au-delà, une nuit sera facturée."
              },
              {
                question: "Proposez-vous un service de navette aéroport ?",
                answer: "Oui, nous offrons un service de navette gratuit depuis et vers l'aéroport international de Nouakchott."
              },
              {
                question: "Les animaux de compagnie sont-ils acceptés ?",
                answer: "Nous acceptons les animaux de compagnie sur demande préalable et moyennant un supplément."
              },
              {
                question: "Avez-vous une piscine chauffée ?",
                answer: "Oui, notre piscine extérieure est chauffée toute l'année et dispose d'un bar aquatique."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-cream-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{faq.question}</h3>
                <p className="text-sand-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;