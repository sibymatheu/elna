import { cardAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(cardAnatomy.keys);

const primary = definePartsStyle({
  container: {
    backgroundColor: "theme.primary",
    border: "solid 1px",
    borderColor: "theme.secondary !important",
    borderRadius: 8,
    color: "inherit",
  },
  header: {
    paddingBottom: "2px",
  },
  body: {
    paddingTop: "2px",
  },
  footer: {
    paddingTop: "2px",
  },
});

const sizes = {
  md: definePartsStyle({
    container: {
      borderRadius: "0px",
    },
  }),
};

export const Card = defineMultiStyleConfig({
  defaultProps: { variant: "primary" },
  variants: { primary },
  sizes,
});
