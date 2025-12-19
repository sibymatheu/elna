import { Box, Flex, useDisclosure } from "@chakra-ui/react";
import { useLocation, type ReactNode } from "@tanstack/react-router";
import { SideMenu } from "./SideMenu";
import { Header } from "../Header";
import { SidebarMobile } from "./SidebarMobile";
import { Background } from "./Background";
import { SelectWallet } from "@core/shared";
import { ToastContainer } from "react-toastify";

const SIDEBAR_WIDTH = 280;
const HEADER_HEIGHT = 70;
export const AppLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isOpen, onClose, onOpen } = useDisclosure({ defaultIsOpen: !1 });
  const { pathname } = useLocation();

  return (
    <Flex w="100%" minH={`100vh`}>
      <SidebarMobile isOpen={isOpen} onClose={onClose} />
      <Box
        position={"fixed"}
        top={0}
        left={{ base: 0, md: 4 }}
        right={0}
        h={`${HEADER_HEIGHT}px`}
        as="nav"
        zIndex={3}
      >
        <Header height={HEADER_HEIGHT} onOpenMenu={onOpen} />
      </Box>
      <Box
        as="aside"
        position={"fixed"}
        top={0}
        left={0}
        w={`${SIDEBAR_WIDTH}px`}
        minH={"100vh"}
        display={{ base: "none", md: "flex" }}
        zIndex={3}
      >
        <SideMenu />
      </Box>
      {pathname === "/" && <Background />}
      <Flex
        w="100%"
        pb={0}
        pl={{ base: "", md: `${SIDEBAR_WIDTH}px` }}
        pt={{
          base: `${HEADER_HEIGHT}px`,
        }}
      >
        <Flex
          p={4}
          w="100%"
          data-content-wrapper
          pl={{ base: 4, md: 0 }}
          position={"relative"}
          zIndex={2}
        >
          {children}
        </Flex>
        <SelectWallet />
        <ToastContainer
          theme="dark"
          draggable={!1}
          newestOnTop
          hideProgressBar
        />
      </Flex>
    </Flex>
  );
};
