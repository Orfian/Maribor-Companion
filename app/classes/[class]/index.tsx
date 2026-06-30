import { useLayoutEffect, useState, useMemo } from "react";
import { View, Text } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { Image } from "expo-image";

import BackgroundContainer from "@/components/common/BackgroundContainer";
import SideMenu from "@/components/menu/SideMenu";
import SideMenuToggle from "@/components/navigation/SideMenuToggle";
import ClassDescription from "@/components/classes/ClassDescription";
import ClassTraits from "@/components/classes/ClassTraits";
import ClassFeatures from "@/components/classes/ClassFeatures";
import ClassTables from "@/components/classes/ClassTables";
import ClassSubclass from "@/components/classes/ClassSubclass";
import ClassResource from "@/components/classes/ClassResource";

import { useTheme } from "@/contexts/ThemeContext";

import { getClassById } from "@/utils/getClasses";
import { getImage } from "@/utils/getImages";
import { stringToRGB } from "@/utils/stringToRGB";

export default function ClassInfo() {
  const navigation = useNavigation();

  const { class: classId } = useLocalSearchParams();
  const selectedClass = getClassById(classId?.toString());

  const [activeSection, setActiveSection] = useState("description");
  const [menuVisible, setMenuVisible] = useState(false);

  const { theme } = useTheme();

  const iconSource = useMemo(() => {
    if (!selectedClass) {
      return null;
    }

    return getImage(selectedClass.icon) || getImage("default_class_icon");
  }, [selectedClass]);

  const menuItems = useMemo(() => {
    if (!selectedClass) {
      return [];
    }

    const items = [
      { id: "header_main", label: selectedClass.name, isHeader: true },
      { id: "description", label: "Description" },
      { id: "traits", label: "Traits" },
      { id: "tables", label: "Tables" },
      { id: "features", label: "Features" },
    ];

    if (selectedClass.subclasses?.length > 0) {
      items.push({ id: "header_sub", label: "Subclasses", isHeader: true });

      selectedClass.subclasses.forEach((sub) => {
        items.push({ id: `subclass_${sub.id}`, label: sub.name });
      });
    }

    if (selectedClass.resources && selectedClass.resources?.length > 0) {
      items.push({ id: "header_res", label: "Resources", isHeader: true });

      selectedClass.resources.forEach((res) => {
        items.push({ id: `resource_${res.id}`, label: res.name });
      });
    }

    return items;
  }, [selectedClass]);

  useLayoutEffect(() => {
    if (!selectedClass || !iconSource) return;

    const activeItem = menuItems.find((item) => item.id === activeSection);
    const headerLabel = activeItem ? activeItem.label : "Menu";

    navigation.setOptions({
      headerTitle: () => (
        <View className="flex-row items-center">
          <Image
            source={iconSource}
            tintColor={stringToRGB(theme.ink.DEFAULT)}
            style={{ width: 25, height: 25, marginRight: 5 }}
            contentFit="contain"
          />
          <Text className="pt-1 font-modesto text-2xl text-ink">
            {selectedClass.name}
          </Text>
        </View>
      ),

      headerRight: () => (
        <SideMenuToggle
          label={headerLabel}
          action={() => setMenuVisible(true)}
        />
      ),
    });
  }, [navigation, selectedClass, iconSource, activeSection, menuItems, theme]);

  if (!selectedClass) return <Text>Not Found</Text>;

  const renderContent = () => {
    if (activeSection === "description")
      return <ClassDescription selectedClass={selectedClass} />;
    if (activeSection === "traits")
      return <ClassTraits selectedClass={selectedClass} />;
    if (activeSection === "tables")
      return <ClassTables selectedClass={selectedClass} />;
    if (activeSection === "features")
      return <ClassFeatures selectedClass={selectedClass} />;

    if (activeSection.startsWith("subclass_")) {
      const subId = activeSection.replace("subclass_", "");
      const subclass = selectedClass.subclasses.find((s) => s.id === subId);

      if (subclass)
        return (
          <ClassSubclass
            selectedClass={selectedClass}
            selectedSubclass={subclass}
          />
        );
    }

    if (activeSection.startsWith("resource_")) {
      const resId = activeSection.replace("resource_", "");
      const resource = selectedClass.resources?.find((r) => r.id === resId);

      if (resource)
        return (
          <ClassResource
            selectedClass={selectedClass}
            selectedResource={resource}
          />
        );
    }

    return <Text>Content not found</Text>;
  };

  return (
    <BackgroundContainer>
      <View className="flex-1">{renderContent()}</View>

      <SideMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        activeSection={activeSection}
        onSelect={(id) => setActiveSection(id)}
        items={menuItems}
      />
    </BackgroundContainer>
  );
}
