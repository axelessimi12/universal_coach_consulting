import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-teal-900 text-white pt-12 pb-6 px-4 text-sm">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Bloc 1 */}
        <div>
          <h4 className="text-white text-lg font-bold mb-4">
            UNIVERSAL Coach Consulting
          </h4>
          <p className="text-gray-300">
            Universal Coach Consulting vous accompagne vers la réussite
            personnelle et professionnelle.
          </p>
          <div className="flex gap-3 mt-4">
            {/* Icônes fictives */}
            <span className="w-6 h-6 bg-white rounded-full text-teal-900 text-center">
              f
            </span>
            <span className="w-6 h-6 bg-white rounded-full text-teal-900 text-center">
              t
            </span>
            <span className="w-6 h-6 bg-white rounded-full text-teal-900 text-center">
              i
            </span>
          </div>
        </div>

        {/* Bloc 2 */}
        <div>
          <h5 className="font-bold mb-3">Liens Rapides</h5>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#">Accueil</a>
            </li>
            <li>
              <a href="#">À propos</a>
            </li>
            <li>
              <a href="#">Témoignages</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        {/* Bloc 3 */}
        <div>
          <h5 className="font-bold mb-3">Nos Services</h5>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#">Coaching Professionnel</a>
            </li>
            <li>
              <a href="#">Coaching Personnel</a>
            </li>
            <li>
              <a href="#">Coaching en Entreprise</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-400 mt-10 border-t border-teal-700 pt-4">
        &copy; {new Date().getFullYear()} Universal Coach Consulting. Tous
        droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
