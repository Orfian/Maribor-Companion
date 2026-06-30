import { View } from "react-native";

export default function Container({
  children,
  left = true,
  right = true,
  top = true,
  bottom = true,
}: {
  children: React.ReactNode;
  left?: boolean;
  right?: boolean;
  top?: boolean;
  bottom?: boolean;
}) {
  const paddingClasses = [
    top && "pt-4",
    bottom && "pb-4",
    left && "pl-4",
    right && "pr-4",
  ]
    .filter(Boolean)
    .join(" ");

  return <View className={paddingClasses}>{children}</View>;
}
