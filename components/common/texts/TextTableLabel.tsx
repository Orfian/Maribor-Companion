import { ReactNode } from "react";
import { Text } from "react-native";

import { TableAlignment, TableAlignmentInfo } from "@/enums";

import { getEnumInfo } from "@/utils/getEnumInfo";

export default function TextTableLabel({
  alignment,
  children,
  className,
}: {
  alignment: TableAlignment;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Text
      className={`text-base leading-5 text-ink-base${className || ""}`}
      numberOfLines={1}
      style={{ textAlign: getEnumInfo(alignment, TableAlignmentInfo, "text") }}
    >
      {children}
    </Text>
  );
}
