import React from "react";

const UniqueApproach: React.FC = () => {
  return (
    <section className="py-20 bg-white px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Notre Approche Unique
          </h2>
          <p className="text-gray-600 mb-6">
            Universal Coach Consulting place l’humain au cœur de sa mission, en
            proposant une approche individualisée, pertinente et axée sur les
            résultats. Notre équipe est composée de coachs certifiés et
            expérimentés.
          </p>
          <p className="text-gray-600 mb-6">
            Grâce à notre méthodologie, nos clients constatent une évolution
            significative de leurs compétences professionnelles et personnelles,
            et une nette amélioration de leur performance.
          </p>
          <button className="bg-orange-400 text-teal-900 hover:bg-teal-900 hover:text-orange-600 px-6 py-3 rounded-3xl hover:bg-orange-600">
            Rencontrez nos coachs
          </button>
        </div>
        <div className="md:w-1/2">
          <img
            src="/images/seance_groupe.jpg"
            alt="Coaching session"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default UniqueApproach;
