import {
  Button,
  Flex,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Textarea,
  useDisclosure,
  type ModalProps,
} from "@chakra-ui/react";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { FieldWrapper } from "../FieldWrapper/FieldWrapper";

import { Principal } from "@dfinity/principal";
import { HiUser } from "react-icons/hi";
import { InputWrapper } from "../InputWrapper/InputWrapper";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getBackendCanister } from "@core/canisters";
import { v4 as uuidv4 } from "uuid";
import { useGetProfile, useToast, useWalletState } from "@core/shared";
import { FaGithub } from "react-icons/fa6";
import { useEffect } from "react";
import { QueryKeys } from "@core/types";
type DeveloperRequestForm = Omit<ModalProps, "children"> & {};
type F = {
  id: string;
  status: any;
  principal: any;
  alias: string;
  description: string;
  email: string;
  github: string;
};

const useDeveloperRequest = () => {
  return useMutation({
    mutationFn: async (payload: F) => {
      try {
        const obj = await getBackendCanister(!1);
        if (obj) {
          const res = await obj.requestDeveloperAccess(payload);
          if (res) {
            return res;
          }
        }
      } catch {
        return !1;
      }
    },
  });
};

export const DeveloperRequestForm: React.FC<DeveloperRequestForm> = ({
  ...props
}) => {
  const methods = useForm<F>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: {},
  });
  const { mutateAsync, isPending } = useDeveloperRequest();
  const { showToast } = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { principalId } = useWalletState();
  const { data } = useGetProfile(principalId);

  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: [QueryKeys.USER_REQUESTS] });
    queryClient.invalidateQueries({ queryKey: [QueryKeys.ROLE] });
    queryClient.invalidateQueries({ queryKey: [QueryKeys.PROFILE] });
  };
  const onSubmit: SubmitHandler<F> = async (values) => {
    if (isPending) {
      return;
    }
    onOpen();
    try {
      const res = await mutateAsync({
        ...values,
        principal: Principal.fromText(values.principal),
        id: uuidv4(),
        status: { pending: null },
        alias: values.alias ?? "",
      });

      if (res && typeof res === "string") {
        showToast({
          message: res,
          title: "",
        });
      } else {
        showToast({
          title: "",
          message: "Request submitted",
        });
      }

      onClose();
      invalidate();
      props.onClose();
    } catch {
      showToast({
        title: "",
        message: "Failed to request developer access",
      });
      onClose();
      invalidate();
    }
  };

  const URL_PATTERN = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,6}(:\d+)?(\/\S*)?$/i;

  useEffect(() => {
    methods.reset({ alias: data?.alias ?? "", principal: principalId ?? "" });
  }, [data, methods, principalId]);
  return (
    <Modal isCentered {...props}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Request Access</ModalHeader>
        <ModalCloseButton />
        <ModalBody position={"relative"}>
          {isOpen && (
            <Flex
              justifyContent={"center"}
              alignItems={"center"}
              position={"absolute"}
              inset={0}
              bg="rgba(0,0,0,.5)"
              zIndex={2}
            >
              <Spinner />
            </Flex>
          )}
          <FormProvider {...methods}>
            <Flex
              onSubmit={methods.handleSubmit(onSubmit)}
              direction={"column"}
              as={"form"}
            >
              <Flex mt={4}>
                <FieldWrapper label="Alias" icon={HiUser}>
                  <InputWrapper name="alias">
                    <Input
                      readOnly
                      placeholder="Alias"
                      {...methods.register("alias", {
                        // required: "Alias name is required",
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Flex>

              <Flex mt={4}>
                <FieldWrapper label="Principal" icon={HiUser}>
                  <InputWrapper name="principal">
                    <Input
                      readOnly
                      placeholder="Principal"
                      {...methods.register("principal", {
                        required: "Principal is required",
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Flex>

              <Flex mt={4}>
                <FieldWrapper label="Email" icon={HiUser}>
                  <InputWrapper name="email">
                    <Input
                      placeholder="Email"
                      {...methods.register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid email format",
                        },
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Flex>

              <Flex mt={4}>
                <FieldWrapper label="Github URL" icon={FaGithub}>
                  <InputWrapper name="github">
                    <Input
                      placeholder="Github URL"
                      {...methods.register("github", {
                        required: "Email is required",
                        pattern: {
                          value: URL_PATTERN,
                          message: "Enter a valid URL",
                        },
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Flex>

              <Flex mt={4}>
                <FieldWrapper label="Description" icon={HiUser}>
                  <InputWrapper name="description">
                    <Textarea
                      placeholder="Description"
                      {...methods.register("description", {
                        required: "Description is required",
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Flex>

              <Flex mt={4} justifyContent={"flex-end"} gap={3}>
                <Button
                  type="button"
                  bg="red.500 !important"
                  onClick={props.onClose}
                >
                  Cancel
                </Button>
                <Button type="submit">Submit</Button>
              </Flex>
            </Flex>
          </FormProvider>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
