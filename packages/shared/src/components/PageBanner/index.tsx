import { Flex, Icon } from "@chakra-ui/react";

export const PageBanner: React.FC<{
  title: string;
  description: string;
  icon: any;
}> = ({ title, description, icon }) => {
  return (
    <Flex direction={"column"}>
      <Flex
        fontSize={20}
        fontWeight={"medium"}
        alignItems={"center"}
        color={"theme.green.500"}
      >
        <Icon as={icon} mr={1} />
        {title}
      </Flex>
      <Flex opacity={0.6}>{description}</Flex>
    </Flex>
  );
};
