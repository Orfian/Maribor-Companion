const classImages: Record<string, any> = {
  class_image: require("@/assets/images/classes/demonkin-rogue.png"),
};

const classIcons: Record<string, any> = {
  default_class_icon: require("@/assets/images/classes/default_icon.png"),
};

const spellIcons: Record<string, any> = {
  default_spell_icon: require("@/assets/images/spells/default_icon.png"),
};

const appImages: Record<string, any> = {
  background: require("@/assets/images/parchment_background.jpg"),
  background_dark: require("@/assets/images/parchment_background_invert.jpg"),
  logo: require("@/assets/images/app-logo.png"),
  placeholder: require("@/assets/images/placeholder.png"),
};

const localImages: Record<string, any> = {
  ...classImages,
  ...classIcons,
  ...spellIcons,
  ...appImages,
};

export function getImage(imageName: string): any {
  if (localImages[imageName]) {
    return localImages[imageName];
  } else {
    return null;
  }
}
