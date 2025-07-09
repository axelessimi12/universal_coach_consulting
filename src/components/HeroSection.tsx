import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="bg-white text-center py-20 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-teal-900">
        Transformez votre potentiel en{" "}
        <span className="text-orange-500">performance exceptionnelle</span>
      </h1>
      <p className="mt-4 text-teal-900 max-w-2xl mx-auto">
        Universal Coach Consulting vous accompagne dans l’atteinte de vos
        objectifs professionnels et personnels grâce à un coaching sur mesure.
      </p>
      <button className="mt-6 px-6 py-3 bg-orange-400 text-teal-900 hover:bg-teal-900 hover:text-orange-600 rounded-3xl hover:bg-orange-600">
        Découvrez nos services
      </button>
    </section>
  );
};

export default HeroSection;
