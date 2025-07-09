import React from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

const ContactSection: React.FC = () => {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-teal-900 mb-4">
          Contactez-nous
        </h2>
        <p className="text-center text-teal-900 mb-10">
          Prêt à transformer votre potentiel en performance ? Prenez contact
          avec nous dès aujourd’hui.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Coordonnées */}
          <div className="space-y-6 text-teal-900">
            <div>
              <h3 className="font-bold text-lg mb-2">Nos Coordonnées</h3>
              <br />
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <MapPin className="text-teal-900" size={20} />
                  Douala, Cameroun
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-teal-900" size={20} />
                  +237 6 12 34 56 78
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-teal-900" size={20} />
                  contact@universal-coach.com
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="text-teal-900" size={20} />
                  Lun–Ven : 9h–18h
                </li>
              </ul>
            </div>

            <div className="bg-gray-100 p-4 rounded text-center text-gray-500">
              📍 Carte de localisation
            </div>
          </div>

          {/* Formulaire */}
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">
                Nom
              </label>
              <input
                id="name"
                type="text"
                placeholder="Votre nom"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 shadow-sm text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Votre email"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 shadow-sm text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            <div>
              <label htmlFor="phone" className="sr-only">
                Téléphone
              </label>
              <input
                id="phone"
                type="text"
                placeholder="Votre téléphone"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 shadow-sm text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                placeholder="Votre message"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-3 shadow-sm text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 transition resize-none h-32"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-orange-400 text-teal-900 hover:bg-teal-900 hover:text-orange-600 px-6 py-3 rounded-3xl transition duration-200"
            >
              Envoyer votre message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
