import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function InsetScrollView({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingBottom: useSafeAreaInsets().bottom,
      }}
    >
      <View className={className}>{children}</View>
    </ScrollView>
  );
}
