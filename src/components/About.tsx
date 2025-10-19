import { Award, Heart, Sparkles } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6 text-gray-900">
              Une Passion pour
              <span className="block text-amber-500">la Beauté</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Depuis plus de 15 ans, notre salon de coiffure est devenu une référence
              d'excellence et de créativité. Nous croyons que chaque personne mérite
              une expérience unique qui sublime sa beauté naturelle.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Notre équipe de coiffeurs passionnés et diplômés se forme continuellement
              aux dernières tendances et techniques pour vous offrir le meilleur service.
              Nous utilisons uniquement des produits haut de gamme, respectueux de vos
              cheveux et de l'environnement.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-gray-900">15+</p>
                <p className="text-sm text-gray-600 font-medium">Années d'expérience</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-gray-900">5000+</p>
                <p className="text-sm text-gray-600 font-medium">Clients satisfaits</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-gray-900">100%</p>
                <p className="text-sm text-gray-600 font-medium">Dévouement</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-amber-500 rounded-3xl transform rotate-3"></div>
            <img
              src="https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Salon interior"
              className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
