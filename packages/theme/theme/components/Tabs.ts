import { tabsAnatomy as parts } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers, defineStyle } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys);

const primary = definePartsStyle({
  tablist: defineStyle({
    borderBottom: "solid 1px",
    borderBottomColor: "theme.dark.100",
  }),
  tab: defineStyle({
    py: 3,

    borderBottom: "2px solid",
    borderBottomColor: "transparent",
    _selected: {
      borderColor: "theme.green.500",
      color: "theme.green.500",
    },
  }),
  tabpanels: defineStyle({
    w: "100%",
    px: 0,
  }),
  tabpanel: defineStyle({
    px: 0,
  }),
});
export const Tabs = defineMultiStyleConfig({
  variants: { primary },
  defaultProps: {
    variant: "primary",
  },
});
