import {
  Box,
  Button,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { AuthGuard, CoveredLoader, useWalletState } from "@core/shared";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { useMemo } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { TbLockExclamation } from "react-icons/tb";
const ADMIN_MENU = [
  { name: "View All Agents", path: "/admin" },
  { name: "Developers", path: "/admin/developers" },
  { name: "Developer Requests", path: "/admin/requests" },
  { name: "White list users", path: "/admin/white-listed-users" },
  { name: "Tools", path: "/admin/tools" },
];

export const AdminLayout: React.FC = () => {
  const { pathname } = useLocation();
  const { isConnected, isAdmin } = useWalletState();

  const label = useMemo(() => {
    const item = ADMIN_MENU.find((item) => item.path === pathname);
    return item?.name ?? "";
  }, [pathname]);
  return (
    <AuthGuard>
      {isConnected && isAdmin ? (
        <Box w="100%">
          <Box w="100%" pb={4}>
            <Menu variant={"select"}>
              {({ isOpen }) => (
                <>
                  <MenuButton
                    rightIcon={<MdOutlineKeyboardArrowDown />}
                    variant={"outline"}
                    isActive={isOpen}
                    as={Button}
                  >
                    {label}
                  </MenuButton>
                  <MenuList
                    minW={160}
                    bg="theme.dark.100"
                    borderColor={"#161616"}
                  >
                    {ADMIN_MENU.map((menu) => {
                      return (
                        <MenuItem
                          fontSize={14}
                          fontWeight={"normal"}
                          as={Link}
                          to={menu.path}
                          key={menu.path}
                          py={2}
                        >
                          {menu.name}
                        </MenuItem>
                      );
                    })}
                  </MenuList>
                </>
              )}
            </Menu>
          </Box>
          <Box bg="#161616" borderRadius={15}>
            <Outlet />
          </Box>
        </Box>
      ) : (
        <FallbackUI />
      )}
    </AuthGuard>
  );
};

const FallbackUI: React.FC = () => {
  const { isConnecting, isAdmin, isFetchingRoles } = useWalletState();

  return (
    <Flex w="100%" alignItems={"center"} justifyContent={"center"}>
      {(isConnecting || isFetchingRoles) && <CoveredLoader />}
      {!isConnecting && !isFetchingRoles && !isAdmin && (
        <Flex direction={"column"} alignItems={"center"}>
          <Flex fontSize={30}>
            <Icon as={TbLockExclamation} />
          </Flex>
          <Flex mt={4} opacity={0.5} userSelect={"none"}>
            You don't have access to this page
          </Flex>
        </Flex>
      )}
    </Flex>
  );
};
