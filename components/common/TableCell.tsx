import { ReactNode } from "react";
import { View } from "react-native";

import { TableAlignment } from "@/enums/TableAlignment";

import TextTableCell from "./texts/TextTableCell";

export default function TableCell({
  alignment,
  bold,
  breakable,
  cellStyle,
  label,
  children,
}: {
  alignment: TableAlignment;
  bold?: boolean;
  breakable?: boolean;
  cellStyle: { width?: number; minWidth?: number; flex?: number };
  label?: boolean;
  children: ReactNode;
}) {
  return (
    <View
      className="px-1 py-0.5"
      style={{
        width: cellStyle.width,
        minWidth: cellStyle.minWidth,
        flex: cellStyle.flex,
        justifyContent: label ? "flex-end" : "flex-start",
      }}
    >
      <TextTableCell alignment={alignment} bold={bold} breakable={breakable}>
        {children}
      </TextTableCell>
    </View>
  );
}
