import React from "react";
import ServiceCard from "../components/ServiceCardProps ";
import { Briefcase, Users, User } from "lucide-react"; // ou autre lib d'icônes

const Services: React.FC = () => {
  return (
    <section className="bg-teal-50 py-16 px-4 text-center">
      <h2 className="text-4xl font-bold text-teal-900 mb-4">
        Nos Services de Coaching
      </h2>
      <p className="text-teal-900 max-w-xl mx-auto mb-10">
        Nous proposons des solutions adaptées à vos besoins spécifiques.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <ServiceCard
          title="Coaching Professionnel"
          description="Accompagnement personnalisé pour atteindre vos objectifs de carrière."
          icon={<Briefcase />}
        />
        <ServiceCard
          title="Coaching en Entreprise"
          description="Solutions sur mesure pour améliorer la performance des équipes."
          icon={<Users />}
        />
        <ServiceCard
          title="Coaching Personnel"
          description="Accompagnement sur vos objectifs personnels avec un suivi adapté."
          icon={<User />}
        />
      </div>
    </section>
  );
};

export default Services;
