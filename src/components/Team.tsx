import { Instagram, Award } from 'lucide-react';

const team = [
  {
    name: 'Sophie Laurent',
    role: 'Directrice & Styliste',
    image: 'https://images.pexels.com/photos/3992869/pexels-photo-3992869.jpeg?auto=compress&cs=tinysrgb&w=600',
    specialty: 'Coupes & Colorations',
    instagram: '@sophie.coiffure',
  },
  {
    name: 'Marie Dubois',
    role: 'Coloriste Expert',
    image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600',
    specialty: 'Balayage & Mèches',
    instagram: '@marie.color',
  },
  {
    name: 'Lucas Martin',
    role: 'Barbier Styliste',
    image: 'https://images.pexels.com/photos/3998365/pexels-photo-3998365.jpeg?auto=compress&cs=tinysrgb&w=600',
    specialty: 'Coupes Homme',
    instagram: '@lucas.barber',
  },
  {
    name: 'Emma Rousseau',
    role: 'Styliste',
    image: 'https://images.pexels.com/photos/3992856/pexels-photo-3992856.jpeg?auto=compress&cs=tinysrgb&w=600',
    specialty: 'Coiffures Événementielles',
    instagram: '@emma.style',
  },
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Notre Équipe
            <span className="block text-amber-500 mt-2">Talentueuse</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Des professionnels passionnés, diplômés et à l'écoute de vos envies
            pour créer le style qui vous ressemble.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <a
                    href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-full font-medium hover:bg-amber-500 hover:text-white transition-colors duration-300"
                  >
                    <Instagram className="w-4 h-4" />
                    <span className="text-sm">{member.instagram}</span>
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-amber-600 font-semibold mb-3">{member.role}</p>
                <div className="flex items-center gap-2 text-gray-600">
                  <Award className="w-4 h-4" />
                  <p className="text-sm">{member.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
