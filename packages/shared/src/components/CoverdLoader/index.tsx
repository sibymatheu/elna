import { Flex, Spinner, type BoxProps } from "@chakra-ui/react";

export const CoveredLoader: React.FC<BoxProps> = () => {
  return (
    <Flex minH={300} justifyContent={"center"} alignItems={"center"} w="100%">
      <Spinner />
    </Flex>
  );
};
