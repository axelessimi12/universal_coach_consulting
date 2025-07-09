import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow py-4 px-6 flex justify-between items-center">
      {/* LOGO */}
      <div className="flex items-center">
        <img
          src="/images/logo_UCC.png"
          alt="Logo Universal"
          className="h-25 w-auto" // ajuste la taille du logo ici
        />
      </div>

      {/* NAVIGATION */}
      <nav className="space-x-6 text-xl font-medium text-teal-900 hidden md:flex">
        <a
          className="hover:text-orange-600 transition-colors duration-200"
          href="#"
        >
          Accueil
        </a>
        <a
          className="hover:text-orange-600 transition-colors duration-200"
          href="#"
        >
          Services
        </a>
        <a
          className="hover:text-orange-600 transition-colors duration-200"
          href="#"
        >
          À propos
        </a>
        <a
          className="hover:text-orange-600 transition-colors duration-200"
          href="#"
        >
          Témoignages
        </a>
        <a
          className="hover:text-orange-600 transition-colors duration-200"
          href="#"
        >
          Contact
        </a>
      </nav>

      {/* BOUTON */}
      <button className="bg-orange-400 text-teal-900 hover:bg-teal-900 hover:text-orange-600 px-4 py-2 rounded-3xl text-md">
        Réserver un coaching
      </button>
    </header>
  );
};

export default Header;
