import { useMemo, useState, useRef } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import type { ColumnFiltersState } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { generateLargeDataset } from "../../mockData";
import type { Employee } from "../../mockData";
import { TableRow } from "./TableRow";
import { FilterInput } from "./FilterInput";

const columnHelper = createColumnHelper<Employee>();

export const DataTable = () => {
  const [data] = useState(() => generateLargeDataset(80000));
  const parentRef = useRef<HTMLDivElement>(null);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const columns = useMemo(() => {
    const baseCols = [
      columnHelper.accessor("id", { header: "ID", size: 80 }),
      columnHelper.accessor("name", {
        header: "Name",
        size: 180,
        filterFn: "arrIncludesSome",
      }),
      columnHelper.accessor("rrn_number", { header: "RRN Number", size: 160 }),
      columnHelper.accessor("status", {
        header: "Status",
        size: 150,
        filterFn: "arrIncludesSome",
      }),
      columnHelper.accessor("location", {
        header: "Location",
        size: 160,
        filterFn: "arrIncludesSome",
      }),
      columnHelper.accessor("workday", { header: "Workday", size: 130 }),
      columnHelper.accessor("birth", { header: "Birth Date", size: 140 }),
      columnHelper.accessor("work_hours", {
        header: "Work Hours",
        size: 150,
        cell: (info) => info.getValue().toFixed(2),
      }),
    ];

    // Fix: Explicitly type the dynamic column accessors
    for (let i = 9; i <= 40; i++) {
      const colId = `col_${i}` as keyof Employee; // Cast key to avoid 'never' type
      baseCols.push(
        columnHelper.accessor(colId as any, {
          header: `Field ${i}`,
          size: 120,
        }) as any
      );
    }
    return baseCols;
  }, []);

  const table = useReactTable({
    data,
    columns,
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  const totalTableWidth = table.getTotalSize();

  return (
    <div
      style={{ maxWidth: "100%", border: "1px solid #ddd", overflowX: "auto" }}
    >
      <div style={{ marginTop: "8px", fontSize: "12px", color: "#666" }}>
        Found {rows.length.toLocaleString()} matching records
      </div>
      <div style={{ width: totalTableWidth }}>
        {/* HEADER SECTION */}
        <div
          style={{
            display: "flex",
            background: "#f4f4f4",
            borderBottom: "2px solid #ddd",
            position: "sticky", // Keeps header visible during vertical scroll
            top: 0,
            zIndex: 2,
          }}
        >
          {table.getHeaderGroups()[0].headers.map((header) => (
            <div
              key={header.id}
              style={{
                width: header.getSize(),
                flex: `0 0 ${header.getSize()}px`,
                padding: "12px 8px",
                boxSizing: "border-box",
                borderRight: "1px solid #eee",
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "12px",
                  textAlign: "center",
                  marginBottom: "8px",
                }}
              >
                {header.column.columnDef.header as string}
              </div>
              <FilterInput column={header.column} table={table} />
            </div>
          ))}
        </div>

        {/* BODY SECTION */}
        <div
          ref={parentRef}
          style={{ height: "600px", overflowY: "auto", position: "relative" }}
        >
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => (
              <TableRow
                key={virtualRow.key}
                row={rows[virtualRow.index]}
                virtualRow={virtualRow}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
