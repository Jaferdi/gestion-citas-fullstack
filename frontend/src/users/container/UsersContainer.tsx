"use client";
import React, { useState, useEffect , useRef } from "react";
import { useGetUsers } from "../hooks/UseGetUsers";
import { useDeleteUsers } from "../hooks/UseDeleteUsers";
import { useAddusers } from "../hooks/UseAddUsers";
import { useUpdateUsers } from "../hooks/UseUpdateUsers";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import Card from "@/shared/components/Card/Card";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import { useSearch } from "@/shared/hooks/UseSearch";
import UserForm from "../components/UseForm";
import FormActions from "@/shared/components/FormActions/FormActions";
import { Toast } from "primereact/toast";
export default function UsersContainer() {
  const toast = useRef<Toast>(null);
  const {
    fetchUsers,
    users,
    loading: fetchLoading,
    totalUsers,
  } = useGetUsers();
  const { deleteUsers } = useDeleteUsers();
  const { addUsers } = useAddusers();
  const { updateUsers } = useUpdateUsers();
  const initialUsers = {
    id: "",
    firstname: "",
    lastname: "",
    email: "",
    phoneNumber: "",
    dni: "",
    password: "",
  };
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<UsersEntity>(
    addUsers,
    deleteUsers,
    updateUsers,
    initialUsers,
  );
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadUsers = async (pageToLoad: number = 1) => {
    try {
      await fetchUsers(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.current?.show({severity: 'error', summary: 'Error', detail: "Failed to load users. Please try again."});
    }
  };

  useEffect(() => {
    loadUsers(1);
  }, []);

  const { filteredItems, handleSearch } = useSearch<UsersEntity>(users, [
    "firstname",
    "lastname",
    "email",
    "phoneNumber",
    "dni",
  ]);

  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadUsers,
    "The user has been deleted."
  );

  const handleEdit = (users: UsersEntity) => {
    setVisible(true);
    setIsEditing(true);
    setNewEntity({ ...users });
  };

  const handleCancelAction = () => {
    handleCancel();
  };

  const usersColumns: ColumnConfig<UsersEntity>[] = [
    { field: "id", header: "ID", sortable: true },
    { field: "firstname", header: "Firstname", sortable: true },
    { field: "lastname", header: "Last Name", sortable: true },
    { field: "email", header: "Email", sortable: true },
    { field: "phoneNumber", header: "Phone Number", sortable: true },
    { field: "dni", header: "DNI", sortable: true },
    {
      field: "actions",
      header: "Actions",
      sortable: false,
      body: (rowData : UsersEntity) => (
        <>
          <CustomButton
            icon="pi pi-pencil"
            onClick={() => handleEdit(rowData)}
          />
          <CustomButton
            icon="pi pi-trash"
            onClick={() => confirmDelete(rowData.id)}
          />
        </>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Users"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialUsers);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit User" : "Add New User"}
              className="p-6 shadow-lg"
            >
              <UserForm
                newEntity={newEntity}
                handleChange={handleChange}
                isEditing={isEditing}
              />
              <FormActions
                isEditing={isEditing}
                onSave={handleSave}
                onUpdate={handleUpdate}
                onCancel={handleCancelAction}
                closeModal={() => setVisible(false)}
                reload={loadUsers}
              />
            </Card>
          </div>
        </Dialog>

        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        <GenericDataTable<UsersEntity>
          data={filteredItems}
          columns={usersColumns}
          loading={fetchLoading}
          totalRecords={totalUsers}
          currentPage={currentPage}
          rowsPerPage={10}
          onPageChange={(page) => {
            loadUsers(page);
            setCurrentPage(page);
          }}
        />
      </div>
    </div>
  );
}
