import React from 'react';
import { Award, Users, Globe, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Hospitalité',
      description: 'L\'accueil chaleureux et authentique de la tradition mauritanienne'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Un service de qualité supérieure dans les moindres détails'
    },
    {
      icon: Globe,
      title: 'Diversité',
      description: 'Un accueil ouvert à toutes les cultures et nationalités'
    },
    {
      icon: Users,
      title: 'Service',
      description: 'Une équipe dédiée à votre confort et satisfaction'
    }
  ];

  const team = [
    {
      name: 'Mohamed Ould Ahmed',
      role: 'Directeur Général',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300',
      description: 'Plus de 20 ans d\'expérience dans l\'hôtellerie de luxe'
    },
    {
      name: 'Fatima Mint Salem',
      role: 'Directrice des Opérations',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300&h=300',
      description: 'Experte en gestion hôtelière et service clientèle'
    },
    {
      name: 'Hassan Ben Ali',
      role: 'Chef Exécutif',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300&h=300',
      description: 'Maître de la cuisine internationale et mauritanienne'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-br from-navy-900 to-navy-700">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)'
          }}
        />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl font-bold mb-6">À Propos de l'As Salam Resort</h1>
            <p className="text-xl opacity-90">
              Une histoire d'excellence et de tradition au service de votre confort
            </p>
          </div>
        </div>
      </section>

      {/* Histoire Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-navy-900 mb-6">Notre Histoire</h2>
              <p className="text-lg text-sand-700 leading-relaxed mb-6">
                Fondé en 2010, l'Hôtel As Salam Resort est né de la vision de créer un havre de paix 
                et de luxe au cœur de Nouakchott. Notre nom, "As Salam" qui signifie "La Paix" en arabe, 
                reflète notre engagement à offrir un environnement serein et accueillant à tous nos visiteurs.
              </p>
              <p className="text-sand-600 mb-6">
                Au fil des années, nous avons su allier les traditions d'hospitalité mauritanienne aux 
                standards internationaux du service hôtelier, créant ainsi une expérience unique qui 
                célèbre notre riche patrimoine culturel.
              </p>
              <p className="text-sand-600">
                Aujourd'hui, nous sommes fiers d'être reconnus comme l'un des établissements de référence 
                de la capitale mauritanienne, accueillant des voyageurs du monde entier dans un cadre 
                d'exception.
              </p>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Histoire de l'hôtel"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Nos Valeurs</h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Les principes qui guident notre action quotidienne et notre engagement envers l'excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-4">{value.title}</h3>
                <p className="text-sand-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Notre Équipe de Direction</h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              Des professionnels passionnés dédiés à votre satisfaction et au rayonnement de l'hôtel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center bg-cream-50 p-8 rounded-xl hover:shadow-lg transition-shadow duration-200"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 object-cover rounded-full mx-auto mb-6 border-4 border-gold-400"
                />
                <h3 className="text-xl font-semibold text-navy-900 mb-2">{member.name}</h3>
                <p className="text-gold-600 font-medium mb-4">{member.role}</p>
                <p className="text-sand-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8">Notre Engagement</h2>
          <p className="text-xl text-cream-200 leading-relaxed mb-8">
            Chez l'As Salam Resort, nous nous engageons à offrir bien plus qu'un simple hébergement. 
            Nous créons des expériences mémorables qui célèbrent la beauté de la Mauritanie tout en 
            répondant aux attentes les plus exigeantes de nos clients internationaux.
          </p>
          <p className="text-lg text-cream-300">
            Notre mission est de faire de chaque séjour un moment privilégié, où le raffinement 
            moderne rencontre l'authenticité de l'hospitalité traditionnelle mauritanienne.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;