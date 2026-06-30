import React from "react";
import { View } from "react-native";

import { TableColumn } from "@/types/HelperTypes";

import TableCell from "@/components/common/TableCell";

export default function TableHeaderRow({
  columns,
  columnStyles,
}: {
  columns: TableColumn[];
  columnStyles: { width?: number; minWidth?: number; flex?: number }[];
}) {
  return (
    <View className={"flex-row"}>
      {columns.map((col, colIndex) => (
        <TableCell
          key={`header-${colIndex}`}
          alignment={col.align}
          breakable={col.break}
          cellStyle={columnStyles[colIndex]}
          label={true}
        >
          {col.topLabel && col.topLabel + "\n"}
          {col.label}
        </TableCell>
      ))}
    </View>
  );
}
