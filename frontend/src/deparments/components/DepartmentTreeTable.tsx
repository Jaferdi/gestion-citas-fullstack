import React from "react";
import { TreeTable } from "primereact/treetable";
import { Column } from "primereact/column";
import { Paginator } from "primereact/paginator";
import { TreeNode } from "@/domain/interfaces/TreeNode";

interface TreeTableDataProps {
  treeNodes: TreeNode[];
  expandedKeys: Record<string, boolean>;
  setExpandedKeys: (keys: Record<string, boolean>) => void;
  showFilters: boolean;
  currentPage: number;
  total: number;
  nameTemplate: (node: TreeNode) => React.ReactNode;
  actionsTemplate: (node: TreeNode) => React.ReactNode;
  onPageChange: (page: number) => void;
  columnsConfig?: {
    name?: { visible?: boolean; header?: string; sortable?: boolean };
    description?: { visible?: boolean; header?: string; sortable?: boolean };
    phoneNumber?: { visible?: boolean; header?: string; sortable?: boolean };
    code?: { visible?: boolean; header?: string; sortable?: boolean };
  };
}

const TreeTableData: React.FC<TreeTableDataProps> = ({
  treeNodes,
  expandedKeys,
  setExpandedKeys,
  showFilters,
  currentPage,
  total,
  nameTemplate,
  actionsTemplate,
  onPageChange,
  columnsConfig = {
    name: { visible: true },
    description: { visible: true },
    phoneNumber: { visible: true },
    code: { visible: true },
  },
}) => {
  return (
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
        
        {columnsConfig.name?.visible !== false && (
          <Column
            field="name"
            header={columnsConfig.name?.header || "Name"}
            body={nameTemplate}
            filter={showFilters}
            filterPlaceholder="Filter by Name"
            sortable={columnsConfig.name?.sortable ?? true}
          />
        )}
        
        {columnsConfig.description?.visible !== false && (
          <Column
            field="description"
            header={columnsConfig.description?.header || "Description"}
            filter={showFilters}
            filterPlaceholder="Filter by Description"
            sortable={columnsConfig.description?.sortable ?? true}
          />
        )}
        
        {columnsConfig.phoneNumber?.visible !== false && (
          <Column
            field="phoneNumber"
            header={columnsConfig.phoneNumber?.header || "Phone Number"}
            filter={showFilters}
            filterPlaceholder="Filter by Phone"
            sortable={columnsConfig.phoneNumber?.sortable ?? true}
          />
        )}
        
        {columnsConfig.code?.visible !== false && (
          <Column
            field="code"
            header={columnsConfig.code?.header || "Code"}
            filter={showFilters}
            filterPlaceholder="Filter by Code"
            sortable={columnsConfig.code?.sortable ?? true}
          />
        )}
        
        <Column header="Actions" body={actionsTemplate} />
      </TreeTable>
      
      <Paginator
        first={(currentPage - 1) * 10}
        rows={10}
        totalRecords={total}
        onPageChange={(e) => {
          const newPage = Math.floor(e.first / e.rows) + 1;
          onPageChange(newPage);
        }}
      />
    </>
  );
};

export default TreeTableData;