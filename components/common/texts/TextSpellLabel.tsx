import { ReactNode } from "react";
import { Text } from "react-native";

import TextBase from "@/components/common/texts/TextBase";

export default function TextSpellLabel({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <TextBase className={className}>
      <Text className="font-bold">{label}: </Text>
      {children}
    </TextBase>
  );
}
