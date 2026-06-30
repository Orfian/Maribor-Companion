import { useRouter } from "expo-router";

import MenuButton from "@/components/menu/MenuButton";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import InsetScrollView from "@/components/common/InsetScrollView";

import { getClasses } from "@/utils/getClasses";
import { getImage } from "@/utils/getImages";

export default function ClassesIndex() {
  const router = useRouter();

  const classes = getClasses();

  return (
    <BackgroundContainer>
      <InsetScrollView>
        {classes.map((clas) => (
          <MenuButton
            key={clas.id}
            icon={getImage(clas.icon) ?? getImage("default_class_icon")}
            label={clas.name}
            onPress={() => router.push(`/classes/${clas.id}`)}
          />
        ))}
      </InsetScrollView>
    </BackgroundContainer>
  );
}
