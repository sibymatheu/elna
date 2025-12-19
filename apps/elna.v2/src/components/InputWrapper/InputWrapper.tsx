import { Box, Flex, Icon } from "@chakra-ui/react";
import type { WizardFormInputs } from "@core/types";
import type { ReactNode } from "@tanstack/react-router";
import { IoIosInformationCircle } from "react-icons/io";
import { useFormContext } from "react-hook-form";
import { getValueByPath } from "@core/utils";

type InputWrapperProps = {
  children: ReactNode;
  name: string;
};
export const InputWrapper: React.FC<InputWrapperProps> = ({
  children,
  name,
}) => {
  const {
    formState: { errors },
  } = useFormContext<WizardFormInputs>();

  const error = getValueByPath(errors, name);

  return (
    <Box w="100%">
      <Box w="100%" position={"relative"}>
        {children}
      </Box>
      {error && (
        <Flex color={"red.500"} fontSize={13} mt={1} alignItems={"center"}>
          <Icon as={IoIosInformationCircle} mr={1} /> {error}
        </Flex>
      )}
    </Box>
  );
};
