import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  type DrawerProps,
} from "@chakra-ui/react";
import { SideMenu } from "./SideMenu";

export const SidebarMobile: React.FC<Omit<DrawerProps, "children">> = ({
  ...props
}) => {
  return (
    <Drawer placement="right" {...props}>
      <DrawerOverlay />
      <DrawerContent bg="theme.background !important">
        {/* <DrawerCloseButton /> */}
        <DrawerBody p={0}>
          <SideMenu />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};
