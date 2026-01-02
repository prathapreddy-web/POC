import React, { useMemo } from "react";
import type { Column, Table } from "@tanstack/react-table";

interface Props {
  column: Column<any, any>;
  table: Table<any>;
}
export const FilterInput = ({ column, table }: Props) => {
  const columnFilterValue = (column.getFilterValue() as string[]) ?? [];

  // 1. Get Unique Values for this column from the entire dataset
  const sortedUniqueValues = useMemo(() => {
    const set = new Set<string>();
    // We access the core model to get values even if currently filtered
    table.getCoreRowModel().flatRows.forEach((row) => {
      set.add(row.getValue(column.id));
    });
    return Array.from(set).sort();
  }, [column.id, table]);

  const toggleValue = (val: string) => {
    const newValue = columnFilterValue.includes(val)
      ? columnFilterValue.filter((v) => v !== val)
      : [...columnFilterValue, val];

    // If array is empty, set to undefined to remove filter
    column.setFilterValue(newValue.length ? newValue : undefined);
  };

  // Logic: If the column is 'location' or 'status', show checkboxes.
  // Otherwise, stay as a text search.
  const isCheckboxFilter = ["location", "status", "name"].includes(column.id);

  if (isCheckboxFilter) {
    return (
      <div
        style={{
          maxHeight: "120px",
          overflowY: "auto",
          fontSize: "11px",
          textAlign: "left",
          background: "#fff",
          padding: "5px",
          border: "1px solid #ccc",
        }}
      >
        {sortedUniqueValues.map((val) => (
          <label key={val} style={{ display: "block", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={columnFilterValue.includes(val)}
              onChange={() => toggleValue(val)}
            />
            {val}
          </label>
        ))}
      </div>
    );
  }

  return (
    <input
      type="text"
      value={(column.getFilterValue() as string) ?? ""}
      onChange={(e) => column.setFilterValue(e.target.value)}
      placeholder="Search..."
      style={{ width: "90%", padding: "4px", fontSize: "12px" }}
    />
  );
};
