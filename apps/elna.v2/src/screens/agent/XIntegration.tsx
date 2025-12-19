import { RiTwitterXLine } from "react-icons/ri";
import { IntegrationCard } from "./IntegrationCard";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  QueryKeys,
  type XAgentIntegrationCreate,
  type XAgentIntegrationResponse,
} from "@core/types";
import axios, { type AxiosResponse } from "axios";
import { ENV } from "@core/env";
import { useContext, useEffect, useId } from "react";
import { IntegrationContext } from "./context";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import {
  Button,
  Flex,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { useToast, useWalletState, useWizard } from "@core/shared";
import { v4 as uuidv4 } from "uuid";
export const useGetAgentXIntegrations = (agent_id?: string) => {
  const { token } = useContext(IntegrationContext);
  return useQuery({
    queryKey: [QueryKeys.X_AGENT_INTEGRATIONS, agent_id],
    queryFn: () =>
      axios.get<unknown, AxiosResponse<XAgentIntegrationResponse>>(
        `${ENV.VITE_INTEGRATIONS_BASE}/integrate/x/${agent_id}`,
        {
          headers: { Authorization: token },
        }
      ),
    select: (response) => response.data,
    enabled: !!agent_id,
    staleTime: 1000 * 60,
    retry: 0,
    refetchOnWindowFocus: false,
  });
};

export const useAddAgentXIntegration = () => {
  const { token } = useContext(IntegrationContext);
  return useMutation({
    mutationFn: (payload: XAgentIntegrationCreate) =>
      axios.post(`${ENV.VITE_INTEGRATIONS_BASE}/integrate/x`, payload, {
        headers: { Authorization: token },
      }),
  });
};
export const useUpdateAgentXIntegration = () => {
  const { token } = useContext(IntegrationContext);
  return useMutation({
    mutationFn: (payload: XAgentIntegrationCreate) =>
      axios.put(`${ENV.VITE_INTEGRATIONS_BASE}/integrate/x`, payload, {
        headers: { Authorization: token },
      }),
  });
};
export const XIntegration: React.FC = () => {
  const { id } = useAgentConfig();
  const { data } = useWizard(id);
  const { principalId } = useWalletState();
  const {
    data: integrationData,
    isFetching: isLoadingIntegrationData,
    refetch,
  } = useGetAgentXIntegrations(id);
  const isEditMode = integrationData && integrationData.PK;
  const { isOpen, onOpen, onClose } = useDisclosure();
  const onClickHandler = () => {
    onOpen();
  };

  const { mutateAsync, isPending } = useAddAgentXIntegration();
  const { mutateAsync: update, isPending: isUpdating } =
    useUpdateAgentXIntegration();
  const { showToast } = useToast();
  const onSubmitHandler: SubmitHandler<XAgentIntegrationCreate> = async (
    values
  ) => {
    const uuid =
      integrationData && integrationData.PK
        ? integrationData.PK.slice(integrationData.PK.lastIndexOf("#") + 1)
        : uuidv4();
    const payload = {
      ...values,
      integration_id: uuid,
    };
    try {
      if (!isEditMode) {
        const { data } = await mutateAsync(payload);
        if (data && data.message) {
          showToast({
            title: "",
            message: data.message,
          });
        }
        refetch();
        onClose();
      } else {
        const { data } = await update(payload);
        if (data && data.message) {
          showToast({
            title: "",
            message: data.message,
          });
        }
        refetch();
        onClose();
      }
    } catch {
      refetch();
      showToast({
        title: "",
        message: isEditMode
          ? "Failed to update config"
          : "Failed to add X config",
      });
    }
  };

  const methods = useForm<XAgentIntegrationCreate>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: {
      agent_id: id,
      agent_name: data?.name ?? "",
      integration_id: "",
      owner: principalId,
      prompt: data?.biography,
      user_id: "",
      x_access_token: "",
      x_access_token_secret: "",
      x_api_key: "",
      x_api_key_secret: "",
      x_bearer_token: "",
    },
  });

  useEffect(() => {
    if (integrationData && integrationData.credentials) {
      methods.reset({
        ...(integrationData && integrationData.credentials
          ? integrationData.credentials
          : {}),
      });
    }
  }, [integrationData, methods]);

  const ID = useId();

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Connect Twitter</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormProvider {...methods}>
              <Flex
                as={"form"}
                direction={"column"}
                onSubmit={methods.handleSubmit(onSubmitHandler)}
                id={ID}
              >
                <Flex mt={5}>
                  <FieldWrapper label="X API Key">
                    <InputWrapper name="x_api_key">
                      <Input
                        {...methods.register("x_api_key", {
                          required: "Required",
                        })}
                        placeholder="X Api Key"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>

                <Flex mt={5}>
                  <FieldWrapper label="X API Secret">
                    <InputWrapper name="x_api_key_secret">
                      <Input
                        {...methods.register("x_api_key_secret", {
                          required: "Required",
                        })}
                        placeholder="X Api Secret"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>

                <Flex mt={5}>
                  <FieldWrapper label="X Access Token">
                    <InputWrapper name="x_access_token">
                      <Input
                        {...methods.register("x_access_token", {
                          required: "Required",
                        })}
                        placeholder="X Access Token"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>

                <Flex mt={5}>
                  <FieldWrapper label="X Access Token Secret">
                    <InputWrapper name="x_access_token_secret">
                      <Input
                        {...methods.register("x_access_token_secret", {
                          required: "Required",
                        })}
                        placeholder="X Access Token Secret"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>

                <Flex mt={5}>
                  <FieldWrapper label="X Bearer Token">
                    <InputWrapper name="x_bearer_token">
                      <Input
                        {...methods.register("x_bearer_token", {
                          required: "Required",
                        })}
                        placeholder="X Bearer Token"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>

                <Flex mt={5}>
                  <FieldWrapper label="X User name">
                    <InputWrapper name="user_id">
                      <Input
                        {...methods.register("user_id", {
                          required: "Required",
                        })}
                        placeholder="X User name"
                      />
                    </InputWrapper>
                  </FieldWrapper>
                </Flex>
              </Flex>
            </FormProvider>
          </ModalBody>
          <ModalFooter>
            <Button
              type="submit"
              form={ID}
              isDisabled={isPending || isUpdating}
            >
              Connect Twitter
              {isPending ||
                (isUpdating && <Spinner size={"sm"} ml={2}></Spinner>)}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <IntegrationCard
        isLoading={isLoadingIntegrationData}
        icon={RiTwitterXLine}
        title="X (Twitter)"
        buttonLabel={isEditMode ? "Edit" : "Connect"}
        onClickButton={onClickHandler}
      ></IntegrationCard>
    </>
  );
};
