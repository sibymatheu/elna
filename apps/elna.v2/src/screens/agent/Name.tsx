import { Box, Flex, Icon, Input, Spinner } from "@chakra-ui/react";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { MdPermIdentity } from "react-icons/md";
import { useWizardNameValidator } from "@core/shared";
import { useCallback } from "react";

import { useFormContext } from "react-hook-form";
import { type WizardFormInputs } from "@core/types";

import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import { IoMdLock } from "react-icons/io";
import { debounce } from "lodash";
export const AgentName: React.FC = () => {
  const { register, watch } = useFormContext<WizardFormInputs>();
  const { mutateAsync, isPending: isCheckingName } = useWizardNameValidator();
  const { isTokenized, isEditMode, data } = useAgentConfig();

  watch(["name"]);

  const debouncedCheck = useCallback(
    debounce(
      async (value: string, resolve: (result: string | true) => void) => {
        const isValid = await mutateAsync(value);
        resolve(isValid || "Name is already exists");
      },
      500
    ),
    []
  );

  const asyncValidate = async (value: string) => {
    debouncedCheck.cancel();
    if (isEditMode && value === data?.name) {
      return !0;
    }
    const res = await new Promise<string | true>((resolve) => {
      debouncedCheck(value, resolve);
    });
    return res;
  };

  return (
    <FieldWrapper label="Agent Name" icon={MdPermIdentity}>
      <InputWrapper name="name">
        <Box position={"relative"} w="100%">
          <Input
            size={"lg"}
            placeholder="Agent name"
            autoFocus
            readOnly={!!isTokenized}
            {...register("name", {
              required: { value: true, message: "Agent name is required" },
              validate: asyncValidate,
            })}
          />

          {isTokenized && (
            <Flex
              position={"absolute"}
              right={2}
              top={0}
              bottom={0}
              my={"auto"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Icon as={IoMdLock} fontSize={20} />
            </Flex>
          )}
          {isCheckingName && (
            <Spinner
              position={"absolute"}
              right={2}
              top={0}
              bottom={0}
              my={"auto"}
            />
          )}
        </Box>
      </InputWrapper>
    </FieldWrapper>
  );
};
