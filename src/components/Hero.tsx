import { Scissors, Phone } from 'lucide-react';

export function Hero() {
  const whatsappNumber = '33612345678';
  const whatsappMessage = encodeURIComponent('Bonjour, je souhaite prendre rendez-vous au salon');

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Scissors className="w-8 h-8" />
            <span className="text-2xl font-bold tracking-tight">Élégance Coiffure</span>
          </div>
          <div className="hidden md:flex gap-8 text-white font-medium">
            <a href="#about" className="hover:text-amber-400 transition-colors duration-300">À propos</a>
            <a href="#services" className="hover:text-amber-400 transition-colors duration-300">Services</a>
            <a href="#gallery" className="hover:text-amber-400 transition-colors duration-300">Galerie</a>
            <a href="#team" className="hover:text-amber-400 transition-colors duration-300">Équipe</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors duration-300">Contact</a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 text-center text-white px-6 max-w-5xl">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
          L'Art de la
          <span className="block text-amber-400">Coiffure</span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-200 font-light leading-relaxed max-w-3xl mx-auto">
          Révélez votre beauté naturelle dans un cadre d'exception.
          Expertise, créativité et passion au service de votre style.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-amber-500 hover:bg-amber-600 text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 flex items-center gap-3 shadow-2xl hover:shadow-amber-500/50 hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Prendre Rendez-vous
          </a>
          <a
            href="#services"
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 border-2 border-white/30 hover:border-white/50"
          >
            Découvrir nos services
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <a href="#about" className="block animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full"></div>
          </div>
        </a>
      </div>
    </section>
  );
}
