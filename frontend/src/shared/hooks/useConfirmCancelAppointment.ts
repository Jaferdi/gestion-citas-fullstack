import Swal from "sweetalert2";

export function useConfirmCancelAppointment(
  cancelAction: (id: string | number) => Promise<void>,
  reloadAction: () => Promise<void>,
  successMessage: string = "Your appointment has been cancelled."
) {
  const confirmCancel = (id: string | number) => {
    Swal.fire({
      title: "Cancel Appointment",
      text: "Are you sure you want to cancel this appointment?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545", 
      cancelButtonColor: "#6c757d", 
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await cancelAction(id);
          await reloadAction();
          Swal.fire("Cancelled!", successMessage, "success");
        } catch (error) {
          Swal.fire(
            "Error!",
            "Failed to cancel appointment.",
            "error"
          );
        }
      }
    });
  };

  return { confirmCancel };
}