import { Flex } from "@chakra-ui/react";
import { useMemo } from "react";

export const CopyRight: React.FC = () => {
  const YEAR = useMemo(() => new Date().getFullYear(), []);
  return (
    <Flex
      fontSize={10}
      w="100%"
      justifyContent={"flex-start"}
      opacity={0.4}
      userSelect={"none"}
    >
      ELNA © {YEAR} All rights reserved.
    </Flex>
  );
};
