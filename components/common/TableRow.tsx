import React from "react";
import { View } from "react-native";

import { TableColumn } from "@/types/HelperTypes";

import TableCell from "@/components/common/TableCell";

export default function TableRow({
  rowIndex,
  columns,
  columnStyles,
  traits,
}: {
  rowIndex: number;
  columns: TableColumn[];
  columnStyles: { width?: number; minWidth?: number; flex?: number }[];
  traits?: boolean;
}) {
  return (
    <View
      className={`flex-row pt-0.5 ${rowIndex % 2 === 0 ? "bg-accent-muted" : "bg-accent-highlight"}`}
    >
      {columns.map((col, colIndex) => {
        const cellValue = col.rows[rowIndex] || "";
        const isFirstColumn = colIndex === 0;

        return (
          <TableCell
            key={`cell-${colIndex}-${rowIndex}`}
            alignment={col.align}
            bold={traits && isFirstColumn}
            breakable={col.break}
            cellStyle={columnStyles[colIndex]}
          >
            {cellValue}
          </TableCell>
        );
      })}
    </View>
  );
}
