import React from "react";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Location } from "@/domain/entities/LocationEntity";


// Template para departamentos
export const departmentOptionTemplate = (option: Department) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);

// Template para subdepartamentos
export const subDepartmentOptionTemplate = (option: SubDepartment) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);

// Template para ubicaciones
export const locationOptionTemplate = (option: Location) => (
  <div className="flex align-items-center">
    <span>{option.name}</span>
  </div>
);