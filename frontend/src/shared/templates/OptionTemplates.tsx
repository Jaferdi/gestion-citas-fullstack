import React from "react";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { TreeNode } from "primereact/treenode";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Staff } from "@/domain/entities/StaffEntity";
import { Room } from "@/domain/entities/RoomEntity";


export const departmentOptionTemplate = (option: Department) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);

export const subDepartmentOptionTemplate = (option: SubDepartment) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);

export const userOptionTemplate = (option: UsersEntity) => (
  <div className="flex align-items-center">
    <span>{option.dni}</span>
  </div>
);

export const procedureOptionTemplate = (option: Procedures) => (
  <div className="flex align-items-center">
    <span>{option.title}</span>
  </div>
);

export const roomOptionTemplate = (option: Room) => (
  <div className="flex align-items-center">
    <span>{option.name || `Room ${option.id}`}</span>
  </div>
);

export const locationOptionTemplate = (option: Location) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);

export const staffOptionTemplate = (option: Staff) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);


 export const nodeTypeTemplate = (node: TreeNode) => {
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
      case "location":
        return <i className="pi pi-map-marker mr-2 text-red-500"></i>;
      case "room":
        return <i className="pi pi-door-open mr-2 text-teal-500"></i>;
      default:
        return <i className="pi pi-circle-fill mr-2 text-gray-500"></i>;
    }
  };

  export const nameTreeNodeTemplate = (node: TreeNode) => {
      return (
        <div className="flex flex-col">
          <div className="flex items-center">
            {nodeTypeTemplate(node)}
            <span>{node.data.name}</span>
          </div>
          {node.data.nodeType === "office" && node.data.location && (
            <div className="ml-6 mt-1 text-xs text-gray-500">
              <b>Location:</b> {node.data.location}              {node.data.rooms && node.data.rooms.length > 0 && (
                <div className="mt-1">
                  <b>Rooms:</b>{" "}
                  {node.data.rooms.map((room: Room, idx: number) => (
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