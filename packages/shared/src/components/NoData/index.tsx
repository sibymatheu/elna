import { Flex, Icon } from "@chakra-ui/react";
import type { ReactNode } from "@tanstack/react-router";
import type { IconType } from "react-icons/lib";
import { TbMoodEmptyFilled } from "react-icons/tb";
export const NoDataFound: React.FC<{
  children?: ReactNode;
  title?: string;
  icon?: IconType;
}> = ({ children, icon = TbMoodEmptyFilled, title = "No data found" }) => {
  return (
    <Flex
      justifyContent={"center"}
      alignItems={"center"}
      minH={300}
      direction={"column"}
      opacity={0.5}
    >
      <Flex>
        <Icon fontSize={50} as={icon} />
      </Flex>
      <Flex>{title}</Flex>
      {children && <Flex>{children}</Flex>}
    </Flex>
  );
};
