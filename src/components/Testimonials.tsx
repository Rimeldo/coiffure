import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Claire Moreau',
    rating: 5,
    text: 'Un salon exceptionnel ! Sophie a su exactement ce dont j\'avais besoin. Je suis repartie avec une coupe magnifique et des conseils précieux.',
    service: 'Coupe & Coloration',
  },
  {
    name: 'Thomas Bernard',
    rating: 5,
    text: 'Lucas est un véritable artiste. Ma coupe est toujours impeccable et l\'ambiance du salon est très agréable. Je recommande à 100% !',
    service: 'Coupe Homme',
  },
  {
    name: 'Isabelle Petit',
    rating: 5,
    text: 'Marie a réalisé un balayage sublime ! Elle a pris le temps d\'écouter mes attentes. Le résultat dépasse mes espérances.',
    service: 'Balayage',
  },
  {
    name: 'Alexandre Durand',
    rating: 5,
    text: 'Excellent service, équipe professionnelle et accueil chaleureux. Je n\'irai plus ailleurs pour mes coupes !',
    service: 'Coupe & Barbe',
  },
  {
    name: 'Nathalie Garnier',
    rating: 5,
    text: 'Emma m\'a coiffée pour mon mariage et c\'était absolument parfait ! Elle a su créer la coiffure de mes rêves.',
    service: 'Coiffure Mariage',
  },
  {
    name: 'Marc Leroy',
    rating: 5,
    text: 'Salon moderne, propre et personnel très compétent. Les produits utilisés sont de grande qualité. Bravo !',
    service: 'Coupe Homme',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Avis de nos
            <span className="block text-amber-500 mt-2">Clients</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            La satisfaction de nos clients est notre plus belle récompense.
            Découvrez leurs témoignages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 hover:-translate-y-2"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-amber-600">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-amber-50 px-8 py-4 rounded-full">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900 text-lg">4.9/5</p>
              <p className="text-sm text-gray-600">Basé sur 250+ avis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
