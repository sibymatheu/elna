import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Flex,
  Image,
  Spinner,
  LinkBox,
  LinkOverlay,
  Icon,
} from "@chakra-ui/react";

import { useWallets } from "../../hooks/useWallet";
import { type WalletAdapter, WalletState } from "@core/types";
import { GoArrowUpRight } from "react-icons/go";
import { useWalletState } from "../../hooks/useWalletState";
import { isLoadedOverIframe } from "@core/utils";
const WalletButton: React.FC<
  WalletAdapter & { onClick?: (id: string) => void }
> = ({ id, name, icon, adapter, onClick }) => {
  const isEmbedded = isLoadedOverIframe();

  if (isEmbedded && adapter.readyState === WalletState.NotDetected) {
    return;
  }
  const onClickHandler = () => {
    if (adapter && adapter.readyState !== WalletState.NotDetected) {
      if (onClick && typeof onClick === "function") {
        onClick(id);
      }
    }
  };

  const IS_NOT_DETECTED = adapter.readyState === WalletState.NotDetected;

  return (
    <Flex
      direction={"row"}
      cursor={"pointer"}
      borderRadius={5}
      gap={4}
      w="100%"
      onClick={onClickHandler}
      alignItems={"center"}
      p={2}
      px={3}
      transition={"all ease .2s"}
      as={LinkBox}
      data-group
      tabIndex={1}
      _hover={{
        bg: "theme.background",
      }}
    >
      <Flex
        boxSize={"40px"}
        bg="white"
        borderRadius={"10px"}
        overflow={"hidden"}
      >
        {IS_NOT_DETECTED && <LinkOverlay href={adapter.url} target="_blank" />}
        <Image src={icon} w="100%" h="100%" alt={name} />
      </Flex>
      <Flex
        transition={"all ease .2s"}
        opacity={0.5}
        _groupHover={{
          opacity: 1,
        }}
      >
        {name}
      </Flex>
      {IS_NOT_DETECTED && (
        <Flex
          position={"absolute"}
          right={0}
          top={0}
          bottom={0}
          justifyContent={"center"}
          alignItems={"center"}
          px={2}
          opacity={0}
          transition={"all ease .2s"}
          _groupHover={{
            opacity: 1,
          }}
        >
          <Icon as={GoArrowUpRight} />
        </Flex>
      )}
    </Flex>
  );
};
export const SelectWallet: React.FC = () => {
  const { wallets, connect } = useWallets();
  const { isConnecting, showWalletModal, closeModal } = useWalletState();
  const onClickHandler = (id: string) => {
    if (!isConnecting) {
      connect(id);
    }
  };
  return (
    <Modal isOpen={showWalletModal} onClose={closeModal}>
      <ModalOverlay />
      <ModalContent maxW={400}>
        <ModalHeader borderBottom={"solid 1px"} borderBottomColor={"#232323"}>
          <Flex direction={"column"}>
            <Flex>Connect your wallet</Flex>
            <Flex fontSize={13} opacity={0.5} fontWeight={"normal"}>
              If you don't have a wallet, you can select a provider and create
              one now.
            </Flex>
          </Flex>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Flex direction={"column"}>
            <Flex direction={"column"} w="100%">
              {wallets.map((wallet) => {
                return (
                  <Flex key={wallet.id} mb={2}>
                    <WalletButton {...wallet} onClick={onClickHandler} />
                  </Flex>
                );
              })}
            </Flex>
          </Flex>
        </ModalBody>
        {isConnecting && (
          <Flex
            py={3}
            justifyContent={"center"}
            alignItems={"center"}
            borderBottomLeftRadius={6}
            borderBottomRightRadius={6}
            bg="theme.background"
          >
            <Spinner thickness="4px" color="theme.green.500" />
          </Flex>
        )}
      </ModalContent>
    </Modal>
  );
};
