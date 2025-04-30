"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { Column } from "primereact/column";
import { useGetDepartment } from "../hooks/UseGetDepartments";
import { useDeleteDepartment } from "../hooks/UseDeleteDepartments";
import { useAddDepartment } from "../hooks/UseAddDepartment";
import { useUpdateDepartment } from "../hooks/UseUpdateDepartment";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Department } from "@/domain/entities/DepartmentEntity";
import { Office } from "@/domain/entities/OfficesEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
import { TreeTable } from "primereact/treetable";
import { Paginator } from "primereact/paginator";
import { TreeNode } from "@/domain/interfaces/TreeNode";
import { Location } from "@/domain/entities/LocationEntity";

export default function DepartmentsContainer() {
  const {
    fetchDepartments,
    departmentList,
    error,
    loading: fetchLoading,
    total,
  } = useGetDepartment();
  const { deleteDepartment } = useDeleteDepartment();
  const { addDepartment } = useAddDepartment();
  const { updateDepartment } = useUpdateDepartment();
  console.log("Department List:", departmentList);
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Department>(
    addDepartment,
    deleteDepartment,
    updateDepartment,
    { id: "", name: "", description: "", phoneNumber: "", code: "" },
    async () => {
      await loadDepartments();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        name: "",
        description: "",
        phoneNumber: "",
        code: "",
      });
    }
  );
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [expandedKeys, setExpandedKeys] = useState({});
  const [treeNodes, setTreeNodes] = useState<TreeNode[]>([]);
  const [allDepartments, setAllDepartments] = useState<Department[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const lastQueryRef = useRef<string>("");

  const createTreeNodes = useCallback((departments: Department[]) => {
    return departments.map((dept) => ({
      key: dept.id.toString(),
      data: {
        ...dept,
        nodeType: "department",
        name: dept.name,
        description: dept.description,
        phoneNumber: dept.phoneNumber,
        code: dept.code,
      },
      children: [
        ...(dept.subdepartments && dept.subdepartments.length > 0
          ? [
              {
                key: `${dept.id}_subdepartments`,
                data: {
                  id: dept.id,
                  name: "Subdepartments",
                  nodeType: "category",
                  description: `${dept.subdepartments.length} subdepartments`,
                },
                children: dept.subdepartments.map((subDept: SubDepartment) => ({
                  key: `${dept.id}_sub_${subDept.id}`,
                  data: {
                    ...subDept,
                    nodeType: "subdepartment",
                    name: subDept.name,
                    description: subDept.description,
                    phoneNumber: subDept.phoneNumber,
                    code: subDept.code,
                  },
                })),
              },
            ]
          : []),
        ...(dept.offices && dept.offices.length > 0
          ? [
              {
                key: `${dept.id}_offices`,
                data: {
                  name: "Offices",
                  nodeType: "category",
                  description: `${dept.offices.length} offices`,
                },
                children: dept.offices.map((office: Office) => ({
                  key: `${dept.id}_office_${office.id}`,
                  data: {
                    ...office,
                    nodeType: "office",
                    name: office.name,
                    description: office.description,
                    phoneNumber: office.phone,
                    location:
                      typeof office.location === "object" &&
                      office.location !== null &&
                      "name" in office.location
                        ? office.location.name
                        : typeof office.location === "string"
                        ? office.location
                        : null,
                        rooms:
                        office.location &&
                        typeof office.location === "object" &&
                        Array.isArray(office.location.room)
                          ? office.location.room
                          : [],
                  },
                })),
              },
            ]
          : []),
          
      ],
    }));
  }, []);

  const nodeTypeTemplate = (node: TreeNode) => {
    const nodeType = node.data.nodeType;

    switch (nodeType) {
      case "department":
        return <i className="pi pi-building mr-2 text-blue-500"></i>;
      case "subdepartment":
        return <i className="pi pi-sitemap mr-2 text-green-500"></i>;
      case "category":
        return <i className="pi pi-folder mr-2 text-orange-500"></i>;
      case "office":
        return <i className="pi pi-home mr-2 text-purple-500"></i>;
      case "staff":
        return <i className="pi pi-user mr-2 text-indigo-500"></i>;
      case "procedure":
        return <i className="pi pi-file mr-2 text-pink-500"></i>;
      default:
        return <i className="pi pi-circle-fill mr-2 text-gray-500"></i>;
    }
  };
  const nameTemplate = (node: TreeNode) => {
    return (
      <div className="flex flex-col">
        <div className="flex items-center">
          {nodeTypeTemplate(node)}
          <span>{node.data.name}</span>
        </div>
        {node.data.nodeType === "office" && node.data.location && (
          <div className="ml-6 mt-1 text-xs text-gray-500">
            <b>Location:</b> {node.data.location}
            {node.data.rooms && node.data.rooms.length > 0 && (
              <div className="mt-1">
                <b>Rooms:</b>{" "}
                {node.data.rooms.map((room: any, idx: number) => (
                  <span key={room.id}>
                    {room.name || `Room ${room.id}`}
                    {idx < node.data.rooms.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const loadDepartments = async (pageToLoad: number = 1) => {
    try {
      await fetchDepartments(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const loadAllDepartmentsForSearch = async () => {
    setIsSearching(true);
    try {
      const response = await fetchDepartments(1, total || 1000);
      setAllDepartments(departmentList);
    } catch (error) {
      console.error("Error fetching all departments for search:", error);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    loadDepartments(1);
  }, []);

  useEffect(() => {
    if (departmentList && departmentList.length > 0) {
      setTreeNodes(createTreeNodes(departmentList));
      setExpandedKeys({});
    }
  }, [createTreeNodes, departmentList, total]);

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearch = useCallback(
    (query: string) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);

      debounceRef.current = setTimeout(async () => {
        if (query === lastQueryRef.current) return;
        lastQueryRef.current = query;

        if (
          query.trim() !== "" &&
          (!allDepartments.length || allDepartments.length < total)
        ) {
          await loadAllDepartmentsForSearch();
        }

        if (query.trim() === "") {
          setTreeNodes(createTreeNodes(departmentList));
          setExpandedKeys({});
          setCurrentPage(1);
        } else {
          const dataToSearch = allDepartments.length
            ? allDepartments
            : departmentList;
          const filtered = dataToSearch.filter((dept) => {
            let match = false;
            Object.keys(dept).forEach((key) => {
              const value = dept[key as keyof Department];
              if (
                typeof value === "string" &&
                value?.toLowerCase().includes(query.toLowerCase())
              ) {
                match = true;
              } else if (Array.isArray(value)) {
                value.forEach((item: any) => {
                  if (typeof item === "object") {
                    Object.keys(item).forEach((subKey) => {
                      if (
                        typeof item[subKey] === "string" &&
                        item[subKey]
                          ?.toLowerCase()
                          .includes(query.toLowerCase())
                      ) {
                        match = true;
                      }
                    });
                  }
                });
              }
            });

            return match;
          });
          const nodes = createTreeNodes(filtered);
          setTreeNodes(nodes);

          const expanded: Record<string, boolean> = {};
          nodes.forEach((node) => {
            if (node.children && node.children.length > 0) {
              node.children.forEach((child) => {
                let childHasMatch = false;
                if (child.children && child.children.length > 0) {
                  child.children.forEach((grandchild) => {
                    const values = Object.values(grandchild.data);
                    if (
                      values.some(
                        (v) =>
                          typeof v === "string" &&
                          v.toLowerCase().includes(query.toLowerCase())
                      )
                    ) {
                      childHasMatch = true;
                    }
                  });
                }
                if (childHasMatch) {
                  expanded[node.key] = true;
                  expanded[child.key] = true;
                }
              });
            }
          });
          setExpandedKeys(expanded);
        }
      }, 500);
    },
    [allDepartments, departmentList, createTreeNodes, total]
  );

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
        await loadDepartments(currentPage);
        setTreeNodes((prev) => prev.filter((node) => node.data.id !== id));
        Swal.fire("Deleted!", "The department has been deleted.", "success");
      }
    });
  };

  const handleEdit = (department: Department) => {
    setVisible(true);
    setIsEditing(true);
    setNewEntity({ ...department });
  };

  const handleCancelAction = () => {
    handleCancel();
  };
  const actionsTemplate = (node: TreeNode) => {
    if (node.data.nodeType === "department") {
      const departmentData: Department = {
        id: node.data.id,
        name: node.data.name,
        description: node.data.description,
        phoneNumber: node.data.phoneNumber,
        code: node.data.code,
      };

      return (
        <div className="flex gap-2">
          <CustomButton
            icon="pi pi-pencil"
            onClick={() => handleEdit(departmentData)}
            className="p-button-sm p-button-rounded p-button-outlined"
          />
          <CustomButton
            icon="pi pi-trash"
            onClick={() => confirmDelete(node.data.id)}
            className="p-button-sm p-button-rounded p-button-outlined p-button-danger"
          />
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Department"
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
                </div>

                <div>
                  <InputText
                    id="description"
                    placeholder="Description"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.description}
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
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <SearchComponent onSearch={handleSearch} />
          <CustomButton
            label="Filters"
            icon="pi pi-filter"
            onClick={() => setShowFilters((prev) => !prev)}
            className="p-button-secondary w-full sm:w-auto py-2 px-6 rounded-md shadow-lg text-gray-700 transition-all hover:bg-gray-300 focus:outline-none"
          />
        </div>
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
            <TreeTable
              value={treeNodes}
              expandedKeys={expandedKeys}
              onToggle={(e) => setExpandedKeys(e.value)}
              resizableColumns
              filterMode="lenient"
              showGridlines
              className="p-treetable-sm"
              tableStyle={{ tableLayout: "auto" }}
            >
              <Column expander style={{ width: "3rem", minWidth: "3rem" }} />
              <Column
                field="name"
                header="Name"
                body={nameTemplate}
                filter={showFilters}
                filterPlaceholder="Filter by Name"
                sortable
              />
              <Column
                field="description"
                header="Description"
                filter={showFilters}
                filterPlaceholder="Filter by Description"
                sortable
              />
              <Column
                field="phoneNumber"
                header="Phone Number"
                filter={showFilters}
                filterPlaceholder="Filter by Phone"
                sortable
              />
              <Column
                field="code"
                header="Code"
                filter={showFilters}
                filterPlaceholder="Filter by Code"
                sortable
              />
              <Column header="Actions" body={actionsTemplate} />
            </TreeTable>
            <Paginator
              first={(currentPage - 1) * 10}
              rows={10}
              totalRecords={total}
              rowsPerPageOptions={[10, 20, 30]}
              onPageChange={(e) => {
                const newPage = Math.floor(e.first / e.rows) + 1;
                loadDepartments(newPage);
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}
