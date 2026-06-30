import { useRouter } from "expo-router";

import MenuButton from "@/components/menu/MenuButton";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import InsetScrollView from "@/components/common/InsetScrollView";

import { getSpells } from "@/utils/getSpells";
import { getImage } from "@/utils/getImages";

export default function SpellsIndex() {
  const router = useRouter();

  const spells = getSpells();

  return (
    <BackgroundContainer>
      <InsetScrollView>
        {spells.map((spell) => (
          <MenuButton
            key={spell.id}
            icon={getImage(spell.icon) ?? getImage("default_spell_icon")}
            label={spell.name}
            onPress={() => router.push(`/spells/${spell.id}`)}
          />
        ))}
      </InsetScrollView>
    </BackgroundContainer>
  );
}
