import { defineStyle, defineStyleConfig } from "@chakra-ui/react";

const primary = defineStyle({
  bg: "theme.green.500",
  color: "gray.900",
  _hover: {
    bg: "theme.green.700",
  },
  _disabled: {
    bg: "theme.green.700 !important",
    _hover: {
      bg: "theme.green.700",
    },
  },
});

const light = defineStyle({
  bg: "#fff",
  color: "gray.900",
  _hover: {
    opacity: 0.8,
  },
  _disabled: {
    opacity: 0.5,
    _hover: {
      opacity: 0.5,
      bg: "#fff !important",
    },
  },
});

const outlined = defineStyle({
  bg: "transaparent",
  color: "theme.green.500",

  border: "solid 1px",
  borderColor: "theme.green.500",
  _hover: {
    bgGradient: "linear(to-r,theme.green.600,  theme.green.400)",
    color: "gray.900",
  },
});

const secondary = defineStyle({
  bg: "theme.secondary",

  fontWeight: "400",
  _hover: {
    bg: "theme.secondary",
    opacity: 0.8,
  },
});
const select = defineStyle({
  bg: "transparent",
  border: "solid 1px",
  borderColor: "theme.secondary",
  fontWeight: "400",
  _hover: {
    bg: "theme.secondary",
    opacity: 0.8,
  },
  _disabled: {
    _hover: {
      opacity: 1,
      bg: "transparent !important",
    },
  },
});
export const Button = defineStyleConfig({
  variants: { primary, outlined, secondary, select, light },
  baseStyle: {
    borderRadius: 10,
    transition: "all ease .2s",
    fontFamily: `"Fira Sans Condensed", sans-serif`,
    textDecoration: "none !important",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 15,
  },
  defaultProps: {
    variant: "primary",
  },
});
