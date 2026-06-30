import { View } from "react-native";

import { EntryType } from "@/types/EntryTypes";

import TextBase from "@/components/common/texts/TextBase";
import Container from "@/components/common/Container";

export default function EntryList({ entry }: { entry: EntryType }) {
  if (entry.type !== "LIST") return null;

  return (
    <Container top={false} bottom={false}>
      <View className="mb-2">
        {entry.entries.map((item, idx) => (
          <TextBase key={idx} className="mb-0">
            {"\u2022\u2002" + item}
          </TextBase>
        ))}
      </View>
    </Container>
  );
}
