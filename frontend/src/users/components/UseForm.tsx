// src/users/components/UserForm.tsx
import React from "react";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import InputText from "@/shared/components/InputText/InputText";

interface UserFormProps {
  newEntity: UsersEntity;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditing: boolean;
}

const UserForm: React.FC<UserFormProps> = ({
  newEntity,
  handleChange,
  isEditing,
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
      </div>
    </div>
  );
};

export default UserForm;
