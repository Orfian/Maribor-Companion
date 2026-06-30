import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { useTheme } from "@/contexts/ThemeContext";

import { stringToRGB } from "@/utils/stringToRGB";

const screenWidth = Dimensions.get("window").width;
const drawerWidth = screenWidth * 0.75;

export default function SideMenu({
  visible,
  onClose,
  onSelect,
  activeSection,
  items,
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (section: string) => void;
  activeSection: string;
  items: { id: string; label: string; isHeader?: boolean }[];
}) {
  const [showMenu, setShowMenu] = useState(visible);
  const slideAnimation = useRef(new Animated.Value(screenWidth)).current;
  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const { theme } = useTheme();

  useEffect(() => {
    if (visible) {
      setShowMenu(true);
      Animated.parallel([
        Animated.timing(slideAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(fadeAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnimation, {
          toValue: drawerWidth,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.in(Easing.cubic),
        }),
        Animated.timing(fadeAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => setShowMenu(false));
    }
  }, [fadeAnimation, slideAnimation, visible]);

  if (!showMenu) return null;

  return (
    <Modal transparent visible={showMenu} onRequestClose={onClose}>
      <View className="flex-1 flex-row">
        <Animated.View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            opacity: fadeAnimation,
          }}
        >
          <Pressable style={{ flex: 1 }} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={{
            width: "65%",
            height: "100%",
            transform: [{ translateX: slideAnimation }],
            position: "absolute",
            right: 0,
          }}
        >
          <View className="h-full w-full bg-primary absolute right-0 pt-12 pl-6">
            <View>
              <Text className="font-bold text-3xl text-ink">Menu</Text>
            </View>

            <ScrollView>
              {items.map((item, idx) => {
                if (item.isHeader) {
                  return (
                    <Text
                      key={idx}
                      className="text-xl mt-4 mb-2 border-t border-secondary pt-2 text-ink"
                    >
                      {item.label}
                    </Text>
                  );
                }

                const isActive = activeSection === item.id;

                return (
                  <Pressable
                    key={idx}
                    onPress={() => {
                      onSelect(item.id);
                      onClose();
                    }}
                    className={`py-1.5 my-1 rounded-l-md border-secondary overflow-hidden ${isActive ? "bg-tertiary/20 border-s-2" : "bg-tertiary/5 border-s"}`}
                    android_ripple={{
                      color: stringToRGB(theme.ripple + " 0.25"),
                      foreground: true,
                    }}
                  >
                    <Text
                      className={`ml-3 text-lg text-ink ${isActive ? "font-bold" : ""}`}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
