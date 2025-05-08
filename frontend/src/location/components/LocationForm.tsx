import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Location } from "@/domain/entities/LocationEntity";

interface LocationFormProps {
  newEntity: Location;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errors?: Record<string, string[]>; 
}

const LocationForm: React.FC<LocationFormProps> = ({
  newEntity,
  handleChange,
  errors = {},
}) => {

  
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Location Name
        </label>
        <InputText
          id="name"
          placeholder="Location Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.name || ""}
          onChange={handleChange}
        />
          {errors.name && errors.name.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="postalCode"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Postal Code
        </label>
        <InputText
          id="postalCode"
          placeholder="Postal Code"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.postalCode || ""}
          onChange={handleChange}
        />
         {errors.postalCode && errors.postalCode.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="autonomous_community"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Autonomous Community
        </label>
        <InputText
          id="autonomous_community"
          placeholder="Autonomous Community"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.autonomous_community || ""}
          onChange={handleChange}
        />
           {errors.autonomous_community && errors.autonomous_community.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>
    </div>
  );
};

export default LocationForm;