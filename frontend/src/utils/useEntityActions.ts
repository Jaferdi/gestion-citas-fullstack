import { useState } from "react";
import Swal from "sweetalert2";

export const useEntityActions = <T extends { id: string }>(
  addFn: (entity: T) => Promise<any>,
  deleteFn: (id: string) => Promise<any>,
  updateFn: (entity: T) => Promise<any>,
  initialEntity: T,
  onSuccess?: () => void,
  onCancel?: () => void
) => {
  const [newEntity, setNewEntity] = useState<T>(initialEntity);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewEntity((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    console.log("Trying to save:", newEntity);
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
  };
};
