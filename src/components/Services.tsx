import { Scissors, Sparkles, Palette, Waves, Crown, Zap } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Coupe Femme',
    description: 'Coupe personnalisée selon votre morphologie et style de vie',
    price: 'À partir de 45€',
    color: 'bg-rose-500',
  },
  {
    icon: Zap,
    title: 'Coupe Homme',
    description: 'Coupe moderne et tendance avec finitions soignées',
    price: 'À partir de 30€',
    color: 'bg-blue-500',
  },
  {
    icon: Palette,
    title: 'Coloration',
    description: 'Coloration sur mesure avec produits premium',
    price: 'À partir de 65€',
    color: 'bg-purple-500',
  },
  {
    icon: Sparkles,
    title: 'Mèches & Balayage',
    description: 'Techniques avancées pour un effet naturel',
    price: 'À partir de 80€',
    color: 'bg-amber-500',
  },
  {
    icon: Waves,
    title: 'Permanente & Lissage',
    description: 'Transformez la texture de vos cheveux durablement',
    price: 'À partir de 90€',
    color: 'bg-teal-500',
  },
  {
    icon: Crown,
    title: 'Coiffure Événementielle',
    description: 'Mise en beauté pour vos occasions spéciales',
    price: 'À partir de 70€',
    color: 'bg-pink-500',
  },
];

export function Services() {
  const whatsappNumber = '33612345678';
  const whatsappMessage = encodeURIComponent('Bonjour, je souhaite prendre rendez-vous');

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Nos Services
            <span className="block text-amber-500 mt-2">d'Exception</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez notre gamme complète de prestations, réalisées avec expertise
            et passion pour sublimer votre beauté.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-amber-500/30 hover:-translate-y-2"
              >
                <div className="p-8">
                  <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <p className="text-amber-600 font-bold text-lg">{service.price}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-amber-500/50 hover:scale-105"
          >
            Réserver votre service
          </a>
        </div>
      </div>
    </section>
  );
}
