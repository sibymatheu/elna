import { Button, Fade, Flex, Spinner } from "@chakra-ui/react";
import { type ReactElement } from "react";
import { useWalletState } from "../../hooks";

export const AuthGuard: React.FC<{ children?: ReactElement }> = ({
  children,
}) => {
  const { isConnecting, openModal, isConnected } = useWalletState();
  if (isConnected) return children;
  return (
    <Flex
      justifyContent={"center"}
      alignItems={"center"}
      w="100%"
      direction={"column"}
      h="70vh"
    >
      <Flex flexDirection={"column"} as={Fade} in={!isConnecting}>
        <Flex textStyle={"info"} my={2}>
          Please connect your wallet
        </Flex>
        <Flex justifyContent={"center"}>
          <Button onClick={openModal}>Connect wallet</Button>
        </Flex>
      </Flex>
      <Flex as={Fade} in={isConnecting}>
        <Spinner />
      </Flex>
    </Flex>
  );
};
