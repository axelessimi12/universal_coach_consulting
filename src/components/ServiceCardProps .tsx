import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div className="bg-white text-teal-900 border-t-4 border-t-orange-500 rounded-2xl p-11 text-center shadow hover:shadow-md transition">
      <div className="flex justify-center mb-4 text-orange-500 text-5xl">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
};

export default ServiceCard;
