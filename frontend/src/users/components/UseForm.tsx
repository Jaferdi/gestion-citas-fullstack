// src/users/components/UserForm.tsx
import React from "react";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import InputText from "@/shared/components/InputText/InputText";

interface UserFormProps {
  newEntity: UsersEntity;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditing: boolean;
  errors?: Record<string, string[]>; 
}

const UserForm: React.FC<UserFormProps> = ({
  newEntity,
  handleChange,
  isEditing,
  errors = {},
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="firstname"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          First Name
        </label>
        <InputText
          id="firstname"
          placeholder="First Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.firstname}
          onChange={handleChange}
        />
        {errors.firstname && errors.firstname.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="lastname"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Last Name
        </label>
        <InputText
          id="lastname"
          placeholder="Last Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.lastname}
          onChange={handleChange}
        />
         {errors.lastname && errors.lastname.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email
        </label>
        <InputText
          id="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.email}
          onChange={handleChange}
        />
        {errors.email && errors.email.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="phoneNumber"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number
        </label>
        <InputText
          id="phoneNumber"
          placeholder="Phone Number"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.phoneNumber}
          onChange={handleChange}
        />
        {errors.phoneNumber && errors.phoneNumber.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="dni"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          DNI
        </label>
        <InputText
          id="dni"
          placeholder="DNI"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.dni}
          onChange={handleChange}
        />
        {errors.dni && errors.dni.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Password
        </label>
        <InputText
          id="password"
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.password}
          onChange={handleChange}
        />
        {errors.password && errors.password.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}
      </div>
    </div>
  );
};

export default UserForm;
