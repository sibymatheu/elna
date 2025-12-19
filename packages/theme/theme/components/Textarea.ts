import { defineStyle, defineStyleConfig } from "@chakra-ui/react";

const outline = defineStyle({
  bg: "#171717",
  borderRadius: 10,
  border: "solid 1px",
  borderColor: "#1b1b1b",

  resize: "none",
  fontSize: "inherit",
  _hover: {
    resize: "vertical",
    borderColor: "#1d1d1d",
  },
});

export const Textarea = defineStyleConfig({
  variants: { outline },
});
