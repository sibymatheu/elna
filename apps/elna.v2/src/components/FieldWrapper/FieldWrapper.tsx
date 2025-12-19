import { chakra, Flex, Icon } from "@chakra-ui/react";
import type { ReactNode } from "react";
import type { IconType } from "react-icons/lib";

type FieldWrapperProps = {
  label: string;
  description?: string;
  icon?: IconType;
  children: ReactNode;
  id?: string;
  isRequired?: boolean;
};
export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  label,
  description,
  children,
  icon,
  id,
  isRequired = !1,
}) => {
  return (
    <Flex direction={"column"} w="100%">
      <Flex htmlFor={id} as="label" direction={"column"}>
        <Flex fontWeight={"500"} alignItems={"center"} fontSize={16}>
          {icon && <Icon mr={2} as={icon} fontSize={20} />}
          {label}
          {isRequired && (
            <chakra.span
              ml={1}
              opacity={0.6}
              fontWeight={"normal"}
              fontSize={13}
            >
              (Required)
            </chakra.span>
          )}
        </Flex>
        <Flex opacity={0.5} fontSize={13}>
          {description}
        </Flex>
      </Flex>
      <Flex mt={3}>{children}</Flex>
    </Flex>
  );
};
