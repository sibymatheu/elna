import { Button, chakra, Flex, Icon, Spinner } from "@chakra-ui/react";
import { isFunction } from "lodash";
import type { IconType } from "react-icons/lib";

type IntegrationCardProps = {
  buttonLabel?: string;
  title: string;
  icon?: IconType;
  onClickButton?: () => void;
  isEnabled?: boolean;
  isLoading?: boolean;
};
export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  buttonLabel = "Connect",
  title,
  icon,
  onClickButton,
  isEnabled = !0,
  isLoading = !1,
}) => {
  const onClickHandler = () => {
    if (isFunction(onClickButton)) {
      onClickButton();
    }
  };
  return (
    <Flex
      bg="#171717"
      p={3}
      borderRadius={8}
      direction={"row"}
      gap={4}
      justifyContent={"space-between"}
      w="100%"
    >
      <Flex justifyContent={"center"} alignItems={"center"}>
        {icon && <Icon fontSize={19} as={icon} />}
        <chakra.span fontSize={15} ml={icon ? 3 : 0} fontWeight={"normal"}>
          {title}
        </chakra.span>
      </Flex>
      <Flex>
        <Button
          size={"sm"}
          isDisabled={!isEnabled || isLoading}
          onClick={onClickHandler}
        >
          {buttonLabel}
          {isLoading && <Spinner ml={2} size={"sm"} />}
        </Button>
      </Flex>
    </Flex>
  );
};
