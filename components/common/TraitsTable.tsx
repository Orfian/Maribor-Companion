import React, { useMemo } from "react";
import { View, Text } from "react-native";

import { TableColumn } from "@/types/HelperTypes";

import TableRow from "@/components/common/TableRow";

import { getLongestString, getTextWidth } from "@/utils/calculations";

export default function TraitsTable({
  name,
  columns,
  className,
}: {
  name: string;
  columns: TableColumn[];
  className?: string;
}) {
  const columnStyles = useMemo(() => {
    if (!columns || columns.length === 0) return [];

    const hasBreakableColumn = columns.some((col) => col.break);

    return columns.map((col) => {
      if (hasBreakableColumn) {
        if (col.break) {
          return { flex: 1 };
        } else {
          const allText = [col.label ?? "", col.topLabel ?? "", ...col.rows];

          const estimatedWidth = getTextWidth(
            getLongestString(allText),
            14,
            0.5,
            12,
          );

          return { width: estimatedWidth };
        }
      } else {
        return { flex: 1 };
      }
    });
  }, [columns]);

  if (!columns || columns.length === 0) return null;

  const rowCount = columns[0].rows.length;
  const rowIndices = Array.from({ length: rowCount }, (_, i) => i);

  return (
    <View className={`w-full ${className || ""}`}>
      {name.length > 0 && (
        <Text className="text-2xl text-ink-base">{name}</Text>
      )}
      {rowIndices.map((rowIndex) => (
        <TableRow
          key={`row-${rowIndex}`}
          rowIndex={rowIndex}
          columns={columns}
          columnStyles={columnStyles}
          traits={true}
        />
      ))}
    </View>
  );
}
