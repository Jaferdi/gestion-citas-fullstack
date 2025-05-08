import { useState } from "react";
import Swal from "sweetalert2";
import validate from "validate.js";
import {constraints} from "@/shared/validations/constraints"

export const useEntityActions = <T extends { id: string }>(
  addFn: (entity: T) => Promise<any>,
  deleteFn: (id: string) => Promise<any>,
  updateFn: (entity: T) => Promise<any>,
  initialEntity: T,
  onSuccess?: () => void,
  onCancel?: () => void
) => {
  const [newEntity, setNewEntity] = useState<T>(initialEntity);
  const [errors, setErrors] = useState<Record<string, string[]>>({});


  const validateEntity = (entity: T): boolean => {
    const relevantConstraints: Record<string, any> = {};
    Object.keys(entity).forEach(key => {
      if (constraints?.[key as keyof typeof constraints]) {
        relevantConstraints[key] = constraints[key as keyof typeof constraints];
      }
    });
    
    const validationErrors = Object.keys(relevantConstraints).length > 0 
      ? validate(entity, relevantConstraints) 
      : null;
    setErrors(validationErrors ?? {});
    return !validationErrors;
  };
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const updatedEntity = { ...newEntity, [id]: value };
    setNewEntity(updatedEntity);
    if (constraints?.[id as keyof typeof constraints]) {
      const fieldErrors = validate({ [id]: value }, { [id]: constraints[id as keyof typeof constraints] });
      setErrors(prev => {
        const newErrors = { ...prev };
        if (fieldErrors?.[id]) {
          newErrors[id] = fieldErrors[id];
        } else {
          delete newErrors[id];
        }
        return newErrors;
      });
    }
  };

  const handleSave = async () => {
    console.log("Trying to save:", newEntity);
    if (!validateEntity(newEntity)) {
      Swal.fire("Validation Error", "Please fix the form errors before saving", "error");
      return; 
    }
    try {
      await addFn(newEntity);
      Swal.fire("Success", "Entity created successfully", "success");
      setNewEntity(initialEntity);
      onSuccess?.();
    } catch (error) {
      Swal.fire("Error", "Failed to create entity", "error");
      console.error("Error adding entity:", error);
    }
  };

  const handleUpdate = async () => {
    console.log("Trying to update:", newEntity);
    if (!validateEntity(newEntity)) {
      const errorDetails = Object.entries(errors)
      .map(([field, messages]) => `• ${field}: ${messages?.join(', ')}`)
      .join('<br>');
      Swal.fire({
        title: "Validation Error",
        html: errorDetails ? `Please fix the following errors:<br>${errorDetails}` : "Please fix the form errors before saving",
        icon: "error"
      });
      return; ; 
    }
    try {
      await updateFn(newEntity);
      Swal.fire("Success", "Entity updated successfully", "success");
      setNewEntity(initialEntity);
      onSuccess?.();
    } catch (error) {
      Swal.fire("Error", "Failed to update entity", "error");
      console.error("Error updating entity:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteFn(id);
      Swal.fire("Deleted", "Entity deleted successfully", "success");
      onSuccess?.();
    } catch (error) {
      Swal.fire("Error", "Failed to delete entity", "error");
      console.error("Error deleting entity:", error);
    }
  };

  const handleCancel = () => {
    setNewEntity(initialEntity);
    onCancel?.();
  };

  return {
    newEntity,
    setNewEntity,
    handleChange,
    handleSave,
    handleUpdate,
    handleDelete,
    handleCancel,
    errors,
    validateEntity,
  };
};
