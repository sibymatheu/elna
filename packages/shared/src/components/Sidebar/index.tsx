import { chakra, Flex, Icon, Link, Tooltip } from "@chakra-ui/react";
import { Link as TanstackLink, useLocation } from "@tanstack/react-router";
import { type Menu } from "@core/types";
import { isFunction } from "lodash";
import { Logo } from "../Logo";
import { useWalletState } from "../../hooks";

type SidebarProps = {
  options: Array<Menu>;
  includeLogo?: boolean;
};

const Badge: React.FC<{ label: string }> = ({ label }) => {
  return (
    <chakra.span
      color="gray.900"
      bg={"theme.green.500"}
      fontSize={10}
      p={"2px"}
      px={2}
      borderRadius={5}
      position={"absolute"}
      right={2}
      display={"inline-flex"}
      justifyContent={"center"}
      alignItems={"center"}
      fontWeight={"500"}
    >
      {label}
    </chakra.span>
  );
};

const MenuItem: React.FC<Menu> = ({
  name,
  icon,
  badge,
  tooltip,
  onClick,
  link,
  isExternal,
  isAdmin,
}) => {
  const { pathname } = useLocation();
  const onClickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isFunction(onClick)) {
      e.preventDefault();
      onClick.call(null);
    }
  };
  return (
    <Tooltip
      label={tooltip}
      isDisabled={!tooltip}
      hasArrow
      placement="top"
      bg="#000"
    >
      <Link
        as={TanstackLink}
        to={link}
        p={3}
        textDecoration={"none !important"}
        display={"flex"}
        alignItems={"center"}
        transition={"all ease .2s"}
        borderRadius={10}
        onClick={onClickHandler}
        _hover={{
          color: "theme.green.500",
          bg: "theme.background",
        }}
        position={"relative"}
        pr={badge ? "45px" : 3}
        aria-label={name}
        role="menuitem"
        color={pathname === link ? "theme.green.500" : isAdmin ? "red.500" : ""}
        {...(link && isExternal ? { target: "_blank" } : {})}
      >
        {icon && <Icon fontSize={16} as={icon} mr={3} />}
        <chakra.span
          whiteSpace={"nowrap"}
          overflow={"hidden"}
          textOverflow={"ellipsis"}
        >
          {name}
        </chakra.span>
        {badge && <Badge label={badge} />}
      </Link>
    </Tooltip>
  );
};
export const Sidebar: React.FC<SidebarProps> = ({
  options,
  includeLogo = false,
}) => {
  const { isAdmin } = useWalletState();
  return (
    <Flex
      bg="theme.secondary"
      w="100%"
      borderRadius={15}
      p={2}
      borderColor={"#212121 !important"}
      border={"solid 1px"}
      role="navigation"
    >
      <Flex direction={"column"} w="100%">
        {includeLogo && (
          <Flex
            alignItems={"flex-start"}
            justifyContent={"flex-start"}
            w="100%"
          >
            <Link as={TanstackLink} to="/">
              <Logo type="full" width={"150px"} />
            </Link>
          </Flex>
        )}
        {options.map((menu) => {
          if (menu.isAdmin && !isAdmin) {
            return null;
          }
          return <MenuItem key={menu.name} {...menu} />;
        })}
      </Flex>
    </Flex>
  );
};
