import {
  createStackNavigator,
  StackNavigationOptions,
  TransitionPresets,
} from "@react-navigation/stack";
import { withLayoutContext } from "expo-router";

const { Navigator: StackNavigator } = createStackNavigator();

export const Stack = withLayoutContext(StackNavigator);

export const Transition: StackNavigationOptions = {
  ...TransitionPresets.SlideFromRightIOS,
  cardOverlayEnabled: true,
  cardShadowEnabled: true,

  cardStyle: {
    shadowColor: "#000000",
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,

    elevation: 12,
  },
};
