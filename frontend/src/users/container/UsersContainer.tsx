"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetUsers } from "../hooks/UseGetUsers";
import { useDeleteUsers } from "../hooks/UseDeleteUsers";
import { useAddusers } from "../hooks/UseAddUsers";
import { useUpdateUsers } from "../hooks/UseUpdateUsers";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
export default function UsersContainer() {
  const {
    fetchUsers,
    users,
    error,
    loading: fetchLoading,
    totalUsers,
  } = useGetUsers();
  const { deleteUsers } = useDeleteUsers();
  const { addUsers } = useAddusers();
  const { updateUsers } = useUpdateUsers();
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
    {
      id: "",
      firstname: "",
      lastname: "",
      email: "",
      phoneNumber: "",
      dni: "",
      password: "",
    },
    async () => {
      await loadUsers();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        firstname: "",
        lastname: "",
        email: "",
        phoneNumber: "",
        dni: "",
        password: "",
      });
    }
  );

  const [filteredUsers, setFilteredUsers] = useState<UsersEntity[]>([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadUsers = async (pageToLoad: number = 1) => {
    try {
      await fetchUsers(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    loadUsers(1);
  }, []);

  useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(
        (usr) =>
          usr.firstname?.toLowerCase().includes(query.toLowerCase()) ||
          usr.lastname?.toLowerCase().includes(query.toLowerCase()) ||
          usr.email?.toLowerCase().includes(query.toLowerCase()) ||
          usr.phoneNumber?.toLowerCase().includes(query.toLowerCase()) ||
          usr.dni?.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  };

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
        await handleDelete(id);
        await loadUsers(currentPage);
        setFilteredUsers((prev) => prev.filter((usr) => usr.id !== id));
        Swal.fire("Deleted!", "The users have been deleted.", "success");
      }
    });
  };

  const handleEdit = (users: UsersEntity) => {
    setVisible(true);
    setIsEditing(true);
    setNewEntity({ ...users });
  };

  const handleCancelAction = () => {
    handleCancel();
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Users"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Users" : "Add New Users"}
              className="p-6 shadow-lg"
            >
              <div className="space-y-4">
                <div>
                  <InputText
                    id="firstname"
                    placeholder="Users Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.firstname}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="lastname"
                    placeholder="Last Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.lastname}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="email"
                    placeholder="Email"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <InputText
                    id="phoneNumber"
                    placeholder="Phone Number"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.phoneNumber}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <InputText
                    id="dni"
                    placeholder="DNI"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.dni}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <InputText
                    id="password"
                    placeholder="Password"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.password}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <CustomButton
                  label={isEditing ? "Update" : "Save"}
                  icon="pi pi-check"
                  onClick={isEditing ? handleUpdate : handleSave}
                  className="p-button-success w-full sm:w-auto py-2 px-6 rounded-md shadow-lg transition-all focus:outline-none"
                />
                <CustomButton
                  label="Cancel"
                  icon="pi pi-times"
                  onClick={handleCancelAction}
                  className="p-button-secondary w-full sm:w-auto py-2 px-6 rounded-md shadow-lg text-gray-700 transition-all hover:bg-gray-300 focus:outline-none"
                />
              </div>
            </Card>
          </div>
        </Dialog>

        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        {fetchLoading ? (
          <div className="flex justify-center items-center">
            <ProgressSpinner
              style={{ width: "50px", height: "50px" }}
              strokeWidth="8"
              fill="var(--surface-ground)"
              animationDuration=".5s"
            />
          </div>
        ) : (
          <>
            <DataTable
              value={filteredUsers}
              paginator
              rows={10}
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              lazy
              totalRecords={totalUsers}
              first={(currentPage - 1) * 10}
              onPage={(e) => {
                const newPage = Math.floor(e.first / e.rows) + 1;
                loadUsers(newPage);
              }}
            >
              <Column
                field="id"
                header="ID"
                sortable
              ></Column>
              <Column
                field="firstname"
                header="First Name"
                sortable
              ></Column>
              <Column
                field="lastname"
                header="Last Name"
                sortable
              ></Column>
              <Column
                field="email"
                header="Email"
                sortable
              ></Column>
              <Column
                field="dni"
                header="DNI"
                sortable
              ></Column>
               <Column
                field="phoneNumber"
                header="Phone Number"
                sortable
              ></Column>
              <Column
                field="actions"
                header="Actions"
                body={(rowData) => (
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
                )}
              ></Column>
            </DataTable>
          </>
        )}
      </div>
    </div>
  );
}
