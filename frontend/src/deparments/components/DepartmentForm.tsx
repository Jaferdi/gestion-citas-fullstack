import React from "react";
import Card from "@/shared/components/Card/Card";
import InputText from "@/shared/components/InputText/InputText";
import CustomButton from "@/shared/components/Button/Button";
import { Department } from "@/domain/entities/DepartmentEntity";

interface DepartmentFormProps {
  isEditing: boolean;
  newEntity: Department;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSave: () => Promise<void>;
  handleUpdate: () => Promise<void>;
  handleCancel: () => void;
  onSuccess?: () => void;
  errors?: Record<string, string[]>;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({
  isEditing,
  newEntity,
  handleChange,
  handleSave,
  handleUpdate,
  handleCancel,
  onSuccess,
  errors = {},
}) => {
  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await handleUpdate();
      } else {
        await handleSave();
      }
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving/updating department:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card
        title={isEditing ? "Edit Department" : "Add New Department"}
        className="p-6 shadow-lg"
      >
        <div className="space-y-4">
          <div>
            <InputText
              id="name"
              placeholder="Department Name"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={newEntity.name}
              onChange={handleChange}
            />
            {errors.name &&
              errors.name.map((error, index) => (
                <small key={index} className="text-red-500 block mt-1">
                  {error}
                </small>
              ))}
          </div>

          <div>
            <InputText
              id="description"
              placeholder="Description"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={newEntity.description}
              onChange={handleChange}
            />
            {errors.description &&
              errors.description.map((error, index) => (
                <small key={index} className="text-red-500 block mt-1">
                  {error}
                </small>
              ))}
          </div>

          <div>
            <InputText
              id="phoneNumber"
              placeholder="Phone Number"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={newEntity.phoneNumber}
              onChange={handleChange}
            />
            {errors.phoneNumber &&
              errors.phoneNumber.map((error, index) => (
                <small key={index} className="text-red-500 block mt-1">
                  {error}
                </small>
              ))}
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <CustomButton
            label={isEditing ? "Update" : "Save"}
            icon="pi pi-check"
            onClick={handleSubmit}
            className="p-button-success w-full sm:w-auto py-2 px-6 rounded-md shadow-lg transition-all focus:outline-none"
          />
          <CustomButton
            label="Cancel"
            icon="pi pi-times"
            onClick={handleCancel}
            className="p-button-secondary w-full sm:w-auto py-2 px-6 rounded-md shadow-lg text-gray-700 transition-all hover:bg-gray-300 focus:outline-none"
          />
        </div>
      </Card>
    </div>
  );
};

export default DepartmentForm;
