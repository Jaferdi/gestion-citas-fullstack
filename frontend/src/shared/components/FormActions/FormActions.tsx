import React from "react";
import CustomButton from "@/shared/components/Button/Button";

interface FormActionsProps {
  isEditing: boolean;
  onSave: () => void;
  onUpdate: () => void;
  onCancel: () => void;
  closeModal?: () => void; // Nuevo prop para cerrar el modal
  saveLabel?: string;
  updateLabel?: string;
  cancelLabel?: string;
  saveIcon?: string;
  cancelIcon?: string;
  isSaving?: boolean;
  reload?: () => void; // Prop para recargar la tabla
}

const FormActions: React.FC<FormActionsProps> = ({
  isEditing,
  onSave,
  onUpdate,
  onCancel,
  closeModal,
  saveLabel = "Save",
  updateLabel = "Update",
  cancelLabel = "Cancel",
  saveIcon = "pi pi-check",
  cancelIcon = "pi pi-times",
  isSaving = false,
  reload,
}) => {
  const handleSave = async () => {
    try {
      await onSave();
      if (reload) reload();
      if (closeModal) closeModal();
    } catch (error) {
      console.error("Error saving:", error);
    }
  };

  const handleUpdate = async () => {
    try {
      await onUpdate();
      if (reload) reload();
      if (closeModal) closeModal();
    } catch (error) {
      console.error("Error updating:", error);
    }
  };

  const handleCancel = () => {
    onCancel();
    if (closeModal) closeModal();
  };

  return (
    <div className="flex justify-end gap-4 mt-6">
      <CustomButton
        label={isEditing ? updateLabel : saveLabel}
        icon={saveIcon}
        onClick={isEditing ? handleUpdate : handleSave}
        disabled={isSaving}
        className="p-button-success w-full sm:w-auto py-2 px-6 rounded-md shadow-lg transition-all focus:outline-none"
      />
      <CustomButton
        label={cancelLabel}
        icon={cancelIcon}
        onClick={handleCancel}
        className="p-button-secondary w-full sm:w-auto py-2 px-6 rounded-md shadow-lg text-gray-700 transition-all hover:bg-gray-300 focus:outline-none"
      />
    </div>
  );
};

export default FormActions;