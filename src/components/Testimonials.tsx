import React from "react";

const testimonials = [
  {
    name: "Marie Dubois",
    title: "Directrice Marketing, TechInnov",
    comment:
      "Le coaching avec Universal m’a aidée à trouver un meilleur équilibre vie pro/perso et à m’affirmer dans mes fonctions.",
    color: "bg-blue-100 text-blue-900",
  },
  {
    name: "Thomas Mardier",
    title: "CEO, Solutions RH",
    comment:
      "Leur coaching d'équipe nous a permis de mieux collaborer et dépasser nos objectifs de performance collective.",
    color: "bg-orange-100 text-orange-900",
  },
  {
    name: "Sophia Lemoine",
    title: "Coach junior",
    comment:
      "Leur méthode est claire et très efficace. Je recommande vivement à tous ceux qui veulent progresser vite.",
    color: "bg-pink-100 text-pink-900",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-teal-900 mb-6">
          Témoignages de nos Clients
        </h2>
        <p className="text-teal-900 mb-12 max-w-2xl mx-auto">
          Découvrez ce que nos clients disent de leur expérience avec Universal
          Coach Consulting.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="p-12 bg-white border-l-4 border-orange-500 rounded-2xl shadow text-teal-900"
            >
              <p className="mb-4 italic">“{t.comment}”</p>
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-gray-700">{t.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
