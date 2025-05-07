// src/shared/components/DataTable/GenericDataTable.tsx
import React, { useState } from "react";
import { DataTable, DataTableValue } from "primereact/datatable";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";

export interface ColumnConfig<T> {
  field: string;
  header: string;
  sortable?: boolean;
  body?: (rowData: T) => React.ReactNode;
}

interface GenericDataTableProps<T extends DataTableValue> {
  data: T[];
  columns: ColumnConfig<T>[];
  loading?: boolean;
  totalRecords: number;
  currentPage: number;
  rowsPerPage?: number;
  onPageChange: (page: number) => void;
  paginatorTemplate?: string;
  lazy?: boolean;
  className?: string;
  expandable?: boolean;
  expansionTemplate?: (data: T) => React.ReactNode;
}

function GenericDataTable<T extends DataTableValue>({
  data,
  columns,
  loading = false,
  totalRecords,
  currentPage,
  rowsPerPage = 10,
  onPageChange,
  paginatorTemplate = "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown",
  lazy = true,
  className = "",
  expandable = false,
  expansionTemplate,
}: GenericDataTableProps<T>) {
  const [expandedRows, setExpandedRows] = useState<any>(null);
  return (
    <div className={`card ${className}`}>
      {loading ? (
        <div className="flex justify-center items-center">
          <ProgressSpinner
            style={{ width: "50px", height: "50px" }}
            strokeWidth="8"
            fill="var(--surface-ground)"
            animationDuration=".5s"
          />
        </div>
      ) : (
        <DataTable
          value={data}
          paginator
          rows={rowsPerPage}
          paginatorTemplate={paginatorTemplate}
          lazy={lazy}
          totalRecords={totalRecords}
          first={(currentPage - 1) * rowsPerPage}
          onPage={(e) => {
            const newPage = Math.floor(e.first / e.rows) + 1;
            onPageChange(newPage);
          }}
          expandedRows={expandable ? expandedRows : undefined}
          onRowToggle={expandable ? (e) => setExpandedRows(e.data) : undefined}
          rowExpansionTemplate={expandable && expansionTemplate ? expansionTemplate : undefined}
        >
          {expandable && <Column expander style={{ width: '3em' }} />}
          {columns.map((col, i) => (
            <Column
              key={i}
              field={col.field}
              header={col.header}
              sortable={col.sortable ?? false}
              body={col.body}
            />
          ))}
        </DataTable>
      )}
    </div>
  );
}

export default GenericDataTable;