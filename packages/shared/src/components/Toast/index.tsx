import { Flex } from "@chakra-ui/react";
import { ToastTypes, type ToastOptionsConfig } from "@core/types";
import { MdDelete } from "react-icons/md";

const ColorScheme: Record<ToastTypes, string> = {
  [ToastTypes.delete]: "red.500",
  [ToastTypes.info]: "green.500",
  [ToastTypes.update]: "green.500",
  [ToastTypes.error]: "red.500",
};
export const Toast: React.FC<ToastOptionsConfig> = ({
  title,
  message,
  type = ToastTypes.info,
}) => {
  const hasIcon = type === ToastTypes.delete;
  return (
    <Flex direction={"column"} pl={hasIcon ? "50px" : ""} position={"relative"}>
      {hasIcon && (
        <Flex
          position={"absolute"}
          left={0}
          top={0}
          bottom={0}
          w="50px"
          justifyContent={"center"}
          alignItems={"center"}
          fontSize={22}
          color={ColorScheme[type]}
        >
          <MdDelete />
        </Flex>
      )}
      <Flex fontWeight={"bold"} color={ColorScheme[type]}>
        {title}
      </Flex>
      <Flex opacity={0.8}>{message}</Flex>
    </Flex>
  );
};
