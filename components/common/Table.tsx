import React, { useMemo } from "react";
import { Text, View } from "react-native";

import {
  fullCasterColumns,
  halfCasterColumns,
  levelsColumn,
  thirdCasterColumns,
} from "@/consts/columns";

import { Caster } from "@/enums";
import { TableColumn } from "@/types/HelperTypes";

import TableRow from "@/components/common/TableRow";
import TableHeaderRow from "@/components/common/TableHeaderRow";

import { getLongestString, getTextWidth } from "@/utils/calculations";

export default function Table({
  name,
  columns,
  levels = false,
  caster = Caster.NONE,
  className,
}: {
  name: string;
  columns: TableColumn[];
  levels?: boolean;
  caster?: Caster;
  className?: string;
}) {
  const activeColumns = useMemo(() => {
    let cols = [...columns];

    switch (caster) {
      case Caster.NONE:
        if (cols.length === 0) {
          return null;
        }
        break;
      case Caster.FULL:
        cols = [...fullCasterColumns, ...cols];
        break;
      case Caster.HALF:
        cols = [...halfCasterColumns, ...cols];
        break;
      case Caster.THIRD:
        cols = [...thirdCasterColumns, ...cols];
        break;
    }

    if (levels) {
      cols = [levelsColumn, ...cols];
    }

    return cols;
  }, [columns, caster, levels]);

  const columnStyles = useMemo(() => {
    if (!activeColumns || activeColumns.length === 0) return [];

    const hasBreakableColumn = activeColumns.some((col) => col.break);

    return activeColumns.map((col) => {
      const labels = [col.label ?? "", col.topLabel ?? ""];
      const minEstimatedWidth = getTextWidth(
        getLongestString(labels),
        14,
        0.5,
        12,
      );

      if (hasBreakableColumn) {
        if (col.break) {
          return { minWidth: minEstimatedWidth, flex: 1 };
        } else {
          const estimatedWidth = Math.max(
            getTextWidth(getLongestString(col.rows), 14, 0.5, 12),
            minEstimatedWidth,
          );
          return { minWidth: estimatedWidth };
        }
      } else {
        return { minWidth: minEstimatedWidth, flex: 1 };
      }
    });
  }, [activeColumns]);

  if (!activeColumns || activeColumns.length === 0) {
    return null;
  }

  const maxRows = Math.max(...activeColumns.map((col) => col.rows.length));
  const rowIndices = Array.from({ length: maxRows }, (_, i) => i);

  return (
    <View className={`w-full ${className || ""}`}>
      {name.length > 0 && (
        <Text className="text-2xl text-ink-base">{name}</Text>
      )}

      <View className="w-full">
        <TableHeaderRow columns={activeColumns} columnStyles={columnStyles} />

        {rowIndices.map((rowIndex) => (
          <TableRow
            key={`row-${rowIndex}`}
            rowIndex={rowIndex}
            columns={activeColumns}
            columnStyles={columnStyles}
          />
        ))}
      </View>
    </View>
  );
}
