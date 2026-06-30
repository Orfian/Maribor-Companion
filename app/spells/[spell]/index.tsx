import { useLayoutEffect } from "react";
import { Text } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";

import BackgroundContainer from "@/components/common/BackgroundContainer";
import SpellDescription from "@/components/spells/SpellDescription";

import { getSpellById } from "@/utils/getSpells";

export default function SpellInfo() {
  const navigation = useNavigation();

  const { spell: spellId } = useLocalSearchParams();
  const selectedSpell = getSpellById(spellId?.toString());

  useLayoutEffect(() => {
    if (!selectedSpell) return;

    navigation.setOptions({
      title: selectedSpell.name,
    });
  }, [navigation, selectedSpell]);

  if (!selectedSpell) return <Text>Not Found</Text>;

  return (
    <BackgroundContainer>
      <SpellDescription selectedSpell={selectedSpell} />
    </BackgroundContainer>
  );
}
