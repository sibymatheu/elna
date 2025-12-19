import { drawerAnatomy as parts } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys);

const baseStyle = definePartsStyle({
  overlay: {},
  dialog: {
    bg: "theme.background",
    color: "inherit",
  },

  header: {
    fontWeight: "500",
    borderColor: "theme.dark.100",
  },
});

export const Drawer = defineMultiStyleConfig({
  baseStyle,
});
