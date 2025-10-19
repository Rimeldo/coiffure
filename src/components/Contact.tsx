import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export function Contact() {
  const whatsappNumber = '33612345678';
  const whatsappMessage = encodeURIComponent('Bonjour, je souhaite prendre rendez-vous au salon');

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Prenez
            <span className="block text-amber-500 mt-2">Rendez-vous</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Contactez-nous dès maintenant pour réserver votre créneau.
            Notre équipe vous attend avec impatience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl shadow-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-6">Réservation rapide</h3>
              <p className="mb-8 text-amber-50 leading-relaxed">
                Réservez votre rendez-vous en quelques secondes via WhatsApp.
                Nous vous répondrons dans les plus brefs délais !
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-amber-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <MessageCircle className="w-6 h-6" />
                Réserver sur WhatsApp
              </a>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Adresse</h4>
                  <p className="text-gray-600">123 Rue de la Beauté<br />75001 Paris, France</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Téléphone</h4>
                  <p className="text-gray-600">+33 6 12 34 56 78</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">contact@elegance-coiffure.fr</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Horaires d'ouverture</h4>
                  <div className="space-y-1 text-gray-600">
                    <p className="flex justify-between gap-4">
                      <span>Lundi - Vendredi:</span>
                      <span className="font-medium">9h00 - 19h00</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span>Samedi:</span>
                      <span className="font-medium">9h00 - 18h00</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span>Dimanche:</span>
                      <span className="font-medium text-red-600">Fermé</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl h-[600px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937604!2d2.3382!3d48.8606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sLouvre%20Museum!5e0!3m2!1sen!2sfr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
