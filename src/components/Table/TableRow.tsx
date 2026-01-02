import { memo } from "react";
import { flexRender, type Row } from "@tanstack/react-table";
import type { VirtualItem } from "@tanstack/react-virtual";
import type { Employee } from "../../mockData";

interface TableRowProps {
  row: Row<Employee>;
  virtualRow: VirtualItem;
}

// export const TableRow = memo(({ row, virtualRow }: TableRowProps) => {
//   // If the row hasn't loaded yet (for true infinite loading from an API)
//   if (!row) {
//     return (
//       <div
//         style={{
//           position: "absolute",
//           top: 0,
//           transform: `translateY(${virtualRow.start}px)`,
//           height: `${virtualRow.size}px`,
//           width: "100%",
//         }}
//         className="skeleton-loader"
//       >
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 0,
//         left: 0,
//         width: "100%",
//         height: `${virtualRow.size}px`,
//         transform: `translateY(${virtualRow.start}px)`,
//         display: "flex",
//         alignItems: "center",
//         borderBottom: "1px solid #eee",
//       }}
//     >
//       {row.getVisibleCells().map((cell) => (
//         <div key={cell.id} style={{ flex: 1, padding: "0 10px" }}>
//           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//         </div>
//       ))}
//     </div>
//   );
// });
export const TableRow = memo(({ row, virtualRow }: TableRowProps) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%", // Fills the 'totalTableWidth' container
        height: `${virtualRow.size}px`,
        transform: `translateY(${virtualRow.start}px)`,
        display: "flex",
        borderBottom: "1px solid #f0f0f0",
        alignItems: "center",
        background: "#fff",
      }}
    >
      {row.getVisibleCells().map((cell: any) => (
        <div
          key={cell.id}
          style={{
            width: cell.column.getSize(),
            flex: `0 0 ${cell.column.getSize()}px`,
            padding: "0 10px",
            boxSizing: "border-box",
            textAlign: "center",
            fontSize: "13px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </div>
      ))}
    </div>
  );
});
