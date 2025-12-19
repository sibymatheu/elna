import { menuAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys);

const select = definePartsStyle({
  list: {
    bg: "#303030",
    border: "solid 1px",
    borderColor: "theme.dark.200",
    p: 0,
    borderRadius: 5,
    boxShadow: "none !important",
    maxW: "140px",
    minW: "140px",
  },
  item: {
    bg: "transparent",
    py: 1,
    borderRadius: 2,
    alignItems: "center",

    _hover: {
      bg: "theme.primary",
    },
    "&[data-selected=true]": {
      opacity: 0.5,
      bg: "theme.primary",
    },
  },
});

const secondary = definePartsStyle({
  list: {
    bg: "rgba(0,0,0,.5)",
    border: "solid 1px",
    borderColor: "theme.background",
    p: 0,
    borderRadius: 5,
    boxShadow: "none !important",
    maxW: "160px",
    minW: "160px",
    backdropFilter: "blur(10px) !important",
    fontSize: 13,
  },
  item: {
    bg: "transparent",
    py: "8px",
    borderRadius: 2,
    alignItems: "center",

    _hover: {
      opacity: 0.6,
    },
    "&[data-selected=true]": {
      opacity: 0.5,
      bg: "theme.primary",
    },
  },
});
export const Menu = defineMultiStyleConfig({
  variants: { select, secondary },
  defaultProps: {
    variant: "select",
  },
});
