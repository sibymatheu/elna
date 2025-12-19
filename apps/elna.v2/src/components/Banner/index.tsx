import { chakra, Flex } from "@chakra-ui/react";
import { BringAi } from "../BringAi";
import type { ReactNode } from "@tanstack/react-router";

export const Banner: React.FC<{ children?: ReactNode }> = ({ children }) => {
  return (
    <Flex w="100%" mt={5} position={"relative"} direction={"column"} pb={30}>
      <Flex
        py={{ base: "20px", md: "40px" }}
        pt={"15px"}
        w="100%"
        borderRadius={15}
        flexDirection={"column"}
      >
        <chakra.span
          fontSize={{
            base: "20px",
            md: "30px",
          }}
          lineHeight={{
            base: "20px",
            md: "35px",
          }}
          fontWeight={"bold"}
        >
          Community-driven, secure
        </chakra.span>
        <chakra.span fontSize={{ base: 15, md: 25 }} fontWeight={"400"}>
          and transparent AI agent creation platform.
        </chakra.span>
      </Flex>
      <Flex gap={5} flexWrap={{ base: "wrap", md: "nowrap" }}>
        <Flex>
          <BringAi />
        </Flex>
        {children && <Flex flex={"auto"}>{children}</Flex>}
      </Flex>
    </Flex>
  );
};
