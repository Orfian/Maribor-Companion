import { ReactNode } from "react";
import { Text } from "react-native";

export default function TextBase({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Text
      className={`text-base leading-5 text-ink-base text-justify mb-2 ${className || ""}`}
      android_hyphenationFrequency="normal"
    >
      {children}
    </Text>
  );
}
