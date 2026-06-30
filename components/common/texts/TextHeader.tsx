import { ReactNode } from "react";
import { Text } from "react-native";

export default function TextHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Text
      className={`text-3xl text-ink-base border-b-2 border-secondary mb-2 ${className || ""}`}
    >
      {children}
    </Text>
  );
}
