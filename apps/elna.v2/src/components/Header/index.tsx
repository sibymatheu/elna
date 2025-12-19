import {
  Button,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Spinner,
  Link as ChakraLink,
  useDisclosure,
  IconButton,
} from "@chakra-ui/react";
import {
  Logo,
  ProfileUpdateGuard,
  usePrincipalId,
  useWallets,
  useWalletState,
} from "@core/shared";
import { shortenPrincipalId } from "@core/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MdOutlineContentCopy } from "react-icons/md";
import { RiArrowDownSFill } from "react-icons/ri";
import { AiTwotoneAppstore } from "react-icons/ai";
import { IoMdPower } from "react-icons/io";
import { CgMenuGridO } from "react-icons/cg";
import { FaPlus } from "react-icons/fa6";
const AuthUserButton: React.FC = () => {
  const { principalId } = useWalletState();
  const { logOut } = useWallets();
  const { onCopy } = usePrincipalId(principalId);
  return (
    <Menu placement="bottom-end" variant={"secondary"}>
      <MenuButton
        as={Button}
        rightIcon={<RiArrowDownSFill />}
        variant="light"
        position={"relative"}
        justifyContent={"center"}
      >
        {shortenPrincipalId(principalId)}
      </MenuButton>
      <MenuList>
        <MenuItem onClick={onCopy}>
          <Icon mr={2} as={MdOutlineContentCopy} />
          {shortenPrincipalId(principalId)}
        </MenuItem>
        <MenuItem as={Link} to="/profile/me">
          <Icon mr={2} as={AiTwotoneAppstore} />
          My Space
        </MenuItem>
        <MenuItem onClick={logOut}>
          <Icon mr={2} as={IoMdPower} />
          Logout
        </MenuItem>
      </MenuList>
    </Menu>
  );
};
export const Header: React.FC<{ height: number; onOpenMenu: () => void }> = ({
  height,
  onOpenMenu,
}) => {
  const { openModal, isConnecting, isConnected, profileActive } =
    useWalletState();
  const [on, set] = useState(false);
  const { pathname } = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  useEffect(() => {
    const onScroll = () => {
      const verticalOffset = window.scrollY;
      if (verticalOffset >= 190) {
        if (!on) set(!0);
      } else {
        if (on) {
          set(!1);
        }
      }
    };
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [on]);

  const ENABLE_MASK = (pathname === "/" && on) || pathname !== "/";

  const onClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isConnected || !profileActive) {
      e.preventDefault();
      if (!isConnected) {
        openModal();
      } else {
        onOpen();
      }

      return;
    }
  };
  return (
    <Flex
      w="100%"
      h={`${height}px`}
      alignItems={"center"}
      px={4}
      bg={ENABLE_MASK ? "theme.background" : ""}
      transition={"all ease .2s"}
      borderBottom={"solid 1px"}
      borderBottomColor={!ENABLE_MASK ? "transparent" : "theme.dark.100"}
    >
      {isOpen && <ProfileUpdateGuard onClose={onClose} />}
      <Flex display={{ base: "flex", md: "none" }}>
        <ChakraLink as={Link} to="/">
          <Logo type="square" boxSize={"70px"} />
        </ChakraLink>
      </Flex>
      <Flex w="100%" justifyContent={"flex-end"} gap={2}>
        <Button
          display={{ base: "none", md: "inline-flex" }}
          as={Link}
          to="/agent/new"
          onClick={onClickHandler}
        >
          Create Agent
        </Button>
        {!isConnected && (
          <Button bg="white !important" onClick={openModal}>
            {isConnecting && <Spinner size={"sm"} mr={1} />}
            Connect Wallet
          </Button>
        )}

        {isConnected && <AuthUserButton />}
        <IconButton
          icon={<FaPlus />}
          onClick={onOpenMenu}
          aria-label="Menu"
          variant={"outline"}
          bg="theme.secondary"
          as={Link}
          display={{ base: "inline-flex", md: "none" }}
          as={Link}
          to="/agent/new"
          onClick={onClickHandler}
        />
        <IconButton
          icon={<CgMenuGridO />}
          onClick={onOpenMenu}
          aria-label="Menu"
          variant={"outline"}
          bg="theme.secondary"
          display={{ base: "inline-flex", md: "none" }}
        />
      </Flex>
    </Flex>
  );
};
