import { Flex, VStack } from "@chakra-ui/react";
import { NAV_MAIN, NAV_SUB } from "../../const/sidebar";
import { CopyRight, Sidebar, HyperLaunch } from "@core/shared";

export const SideMenu: React.FC = () => {
  return (
    <Flex w="100%">
      <VStack spacing={4} p={4} w="100%">
        <Flex w="100%">
          <Sidebar options={NAV_MAIN} includeLogo />
        </Flex>
        <Flex w="100%">
          <Sidebar options={NAV_SUB} />
        </Flex>
        <Flex>
          <HyperLaunch />
        </Flex>
        <Flex w="100%">
          <CopyRight />
        </Flex>
      </VStack>
    </Flex>
  );
};
