import { extendTheme } from "@chakra-ui/react";
import { colors } from "./colors";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Tooltip } from "./components/Tooltip";
import { Modal } from "./components/Modal";
import { Tabs } from "./components/Tabs";
import { Menu } from "./components/Menu";
import { Input } from "./components/Input";
import { Drawer } from "./components/Drawer";
import { Textarea } from "./components/Textarea";
export const AppTheme = extendTheme({
  shadows: {
    yellowShadow: `0px 0px 0px 6px #7c7f02 !important`,
  },
  textStyles: {
    info: {
      fontWeight: 500,
      fontSize: 18,
    },
    label: {
      fontWeight: "bold",
      fontSize: 14,
    },
  },
  styles: {
    global: () => ({
      ".Toastify__progress-bar--wrp": {
        h: "3px",
      },
      ".Toastify__toast-theme--dark": {
        background: "#181818 !important",
        backdropFilter: "blur(6px)",
      },
      ".Toastify__progress-bar-theme--dark": {
        bg: "theme.secondary",
      },
      ".Toastify__progress-bar": {
        bg: "theme.green.500",
      },
      "*::-webkit-scrollbar-track": {
        WebkitBoxShadow: "inset 0 0 6px rgba(0, 0, 0, 0.3)",
        backgroundColor: "rgba(0, 0, 0, 0)",
      },
      "*::-webkit-scrollbar": {
        width: "10px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      },
      "*::-webkit-scrollbar-thumb": {
        backgroundColor: "#131313",
        borderRadius: "rgba(0, 0, 0, 0)",
      },
      body: {
        bg: "theme.background",
        fontSize: 15,
        color: "#e1e1e1",
      },
    }),
  },
  colors,
  config: { initialColorMode: "dark", useSystemColorMode: false },
  fonts: {
    body: '"Inter", sans-serif',
  },
  breakpoints: {
    extraLarge: 1600,
  },
  fontSizes: { body: "12px" },
  components: {
    Button,
    Card,
    Tooltip,
    Modal,
    Tabs,
    Menu,
    Input,
    Drawer,
    Textarea,
  },
});
