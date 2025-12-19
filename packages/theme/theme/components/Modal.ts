import { modalAnatomy as parts } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(parts.keys);

const baseStyle = definePartsStyle({
  dialog: {
    bg: "theme.gray",
    borderRadius: 5,
    width: "90%",
  },
  overlay: {
    backdropFilter: "blur(5px)",
  },
});

export const Modal = defineMultiStyleConfig({
  baseStyle,
});
