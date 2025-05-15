"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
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
import { Location } from "@/domain/entities/LocationEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import Card from "@/shared/components/Card/Card";
import { ProgressSpinner } from "primereact/progressspinner";
import { TreeTable } from "primereact/treetable";
import { Paginator } from "primereact/paginator";
import { TreeNode } from "@/domain/interfaces/TreeNode";
import { nameTreeNodeTemplate } from "@/shared/templates/OptionTemplates";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import { Office } from "@/domain/entities/OfficesEntity";
import { Room } from "@/domain/entities/RoomEntity";
import DepartmentForm from "../components/DepartmentForm";
import TreeTableData from "../components/DepartmentTreeTable";

export default function DepartmentsContainer() {
  const {
    fetchDepartments,
    departmentList,
    loading: fetchLoading,
    total,
  } = useGetDepartment();
  const { deleteDepartment } = useDeleteDepartment();
  const { addDepartment } = useAddDepartment();
  const { updateDepartment } = useUpdateDepartment();
  const initialDepartment = {
    id: "",
    name: "",
    description: "",
    phoneNumber: "",
    code: "",
  };
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
    errors
  } = useEntityActions<Department>(
    addDepartment,
    deleteDepartment,
    updateDepartment,
    initialDepartment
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
        ...(Array.isArray(dept.locations) && dept.locations.length > 0
          ? [
              {
                key: `${dept.id}_locations`,
                data: {
                  name: "Locations",
                  nodeType: "category",
                  description: `${dept.locations.length} locations`,
                },
                children: dept.locations.map((location: Location) => {
                  const locationNode = {
                    key: `${dept.id}_location_${location.id}`,
                    data: {
                      ...location,
                      nodeType: "location",
                      name: location.name,
                      postalCode: location.postalCode,
                      autonomous_community: location.autonomous_community,
                    },
                    children: [] as TreeNode[],
                  };
                  if (location.offices) {
                    const officesArray = Array.isArray(location.offices)
                      ? location.offices
                      : [location.offices];

                    officesArray.forEach((office: Office) => {
                      const officeNode = {
                        key: `${dept.id}_location_${location.id}_office_${office.id}`,
                        data: {
                          ...office,
                          nodeType: "office",
                          name: `Office: ${office.name ?? "Unnamed Office"}`,
                          description: office.description ?? "",
                          floor: office.floor ?? "",
                          phone: office.phone ?? "",
                        },
                        children: [] as TreeNode[],
                      };
                      if (office.room && Array.isArray(office.room)) {
                        (office.room as Room[]).forEach((room: Room) => {
                          officeNode.children.push({
                            key: `${dept.id}_location_${location.id}_office_${office.id}_room_${room.id}`,
                            data: {
                              ...room,
                              nodeType: "room",
                              name: `Room: ${room.name ?? "Unnamed Room"}`,
                              address: room.address ?? "",
                            },
                          });
                        });
                      }
                      locationNode.children.push(officeNode);
                    });
                  }

                  return locationNode;
                }),
              },
            ]
          : []),
      ],
    }));
  }, []);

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
      const response = await fetchDepartments(1, total ?? 1000);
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

  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadDepartments,
    "The department has been deleted."
  );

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
          <DepartmentForm
            isEditing={isEditing}
            newEntity={newEntity}
            handleChange={handleChange}
            handleSave={handleSave}
            handleUpdate={handleUpdate}
            errors={errors}
            handleCancel={handleCancelAction}
            onSuccess={() => {
              setVisible(false);
              loadDepartments(currentPage);
            }}
          />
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
          <TreeTableData
            treeNodes={treeNodes}
            expandedKeys={expandedKeys}
            setExpandedKeys={setExpandedKeys}
            showFilters={showFilters}
            currentPage={currentPage}
            total={total}
            nameTemplate={nameTreeNodeTemplate}
            actionsTemplate={actionsTemplate}
            onPageChange={(page) => loadDepartments(page)}
            columnsConfig={{
              name: { header: "Name", sortable: true },
              description: { header: "Description", sortable: true },
              phoneNumber: { header: "Phone Number", sortable: true },
              code: { header: "Code", sortable: true },
            }}
          />
        )}
      </div>
    </div>
  );
}
