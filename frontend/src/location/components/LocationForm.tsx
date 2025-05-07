import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Location } from "@/domain/entities/LocationEntity";

interface LocationFormProps {
  newEntity: Location;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const LocationForm: React.FC<LocationFormProps> = ({
  newEntity,
  handleChange,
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
      </div>
    </div>
  );
};

export default LocationForm;