import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Room } from "@/domain/entities/RoomEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { Dropdown } from "primereact/dropdown";

interface RoomFormProps {
  newEntity: Room;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  locations: Location[];
  setNewEntity: React.Dispatch<React.SetStateAction<Room>>;
  errors?: Record<string, string[]>;
}

const RoomForm: React.FC<RoomFormProps> = ({
  newEntity,
  handleChange,
  locations,
  setNewEntity,
  errors={},
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <InputText
          id="name"
          placeholder="Room Name"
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
          htmlFor="address"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Address
        </label>
        <InputText
          id="address"
          placeholder="Address"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.address || ""}
          onChange={handleChange}
        />
        {errors.address && errors.address.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>
      
      <div>
        <label
          htmlFor="location"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Location
        </label>
        <Dropdown
          id="location"
          value={newEntity.location || 0}
          options={locations}
          onChange={(e) => {
            setNewEntity((prev) => ({
              ...prev,
              location: e.value,
            }));
          }}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Location"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>
    </div>
  );
};

export default RoomForm;