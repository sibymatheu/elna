import { Flex, Icon, LinkBox, LinkOverlay } from "@chakra-ui/react";
import { MdArrowOutward } from "react-icons/md";

export const HyperLaunch: React.FC = () => {
  return (
    <Flex
      direction={"column"}
      border={"solid 1px #1a1a1a"}
      borderRadius={15}
      p={5}
      cursor={"pointer"}
      data-group
      transition={"all ease .2s"}
      _hover={{
        bg: "theme.secondary",
      }}
      as={LinkBox}
      position={"relative"}
    >
      <Icon
        position={"absolute"}
        right={"10px"}
        top={"10px"}
        as={MdArrowOutward}
        opacity={0.3}
        transition={"all ease .2s"}
        fontSize={18}
        _groupHover={{
          opacity: 1,
        }}
      />
      <Flex
        bgGradient={`linear(to-r,theme.green.500,#fff,#fff)`}
        bgClip={"text"}
        fontWeight={"600"}
        fontSize={16}
      >
        HyperLaunch
      </Flex>
      <Flex
        opacity={0.5}
        mt={"4px"}
        fontSize={13}
        _groupHover={{ opacity: 0.8 }}
      >
        Tokenizing Agents faster than you can say "To the Moon!"
      </Flex>
      <LinkOverlay
        href="https://hyperlaunch.fun/"
        target="_blank"
      ></LinkOverlay>
    </Flex>
  );
};
