import Swal from "sweetalert2";

export function useConfirmDelete(
  deleteAction: (id: string) => Promise<void>,
  reloadAction: () => Promise<void>,
  successMessage: string = "The item has been deleted."
) {
  const confirmDelete = (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this action",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteAction(id);
        await reloadAction();
        Swal.fire("Deleted!", successMessage, "success");
      }
    });
  };

  return { confirmDelete };
}