import { Children, ReactNode } from "react";
import { Text } from "react-native";

import { getEnumInfo } from "@/utils/getEnumInfo";

import { TableAlignment, TableAlignmentInfo } from "@/enums";

export default function TextTableCell({
  alignment,
  bold,
  breakable,
  children,
}: {
  alignment: TableAlignment;
  bold?: boolean;
  breakable?: boolean;
  children: ReactNode;
}) {
  const lines = breakable ? undefined : Children.count(children);

  const textAlign = getEnumInfo(alignment, TableAlignmentInfo, "text");

  return (
    <Text
      className={`${bold ? "font-bold" : ""} text-base leading-5 text-ink-base`}
      android_hyphenationFrequency={breakable ? "normal" : "none"}
      numberOfLines={lines}
      style={{ textAlign }}
    >
      {children}
    </Text>
  );
}
