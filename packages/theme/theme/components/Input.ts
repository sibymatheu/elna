import { inputAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(inputAnatomy.keys);

const primary = definePartsStyle({
  field: {
    bg: "#171717",
  },
});

const outlined = definePartsStyle({
  field: {
    bg: "transparent",
  },
});

export const Input = defineMultiStyleConfig({
  variants: { primary, outlined },
  baseStyle: {
    field: {
      borderRadius: 10,
      border: "solid 1px",
      borderColor: "#1b1b1b",
      fontSize: "inherit",
      _hover: {
        borderColor: "#1d1d1d",
      },
    },
  },
  defaultProps: {
    variant: "primary",
  },
});
