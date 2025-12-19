import { BiLogoTelegram } from "react-icons/bi";
import { IntegrationCard } from "./IntegrationCard";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  QueryKeys,
  type TelegramAgentIntegrationResponse,
  type TelegramIntegrationCreate,
} from "@core/types";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { ENV } from "@core/env";
import { useContext, useEffect, useId } from "react";
import { IntegrationContext } from "./context";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import { useToast, useWalletState, useWizard } from "@core/shared";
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
import { v4 as uuidv4 } from "uuid";

export const useAddTelegramIntegration = () => {
  const { token } = useContext(IntegrationContext);
  const { showToast } = useToast();
  return useMutation({
    mutationFn: (payload: TelegramIntegrationCreate) =>
      axios.post<TelegramIntegrationCreate>(
        `${ENV.VITE_TELEGRAM_INTEGRATIONS}/integrate/telegram`,
        payload,
        { headers: { Authorization: token } }
      ),
    onError: (error: AxiosError<{ error?: string }>) => {
      const errorMsg =
        error.response?.data.error || error.message || "Something went wrong";
      showToast({
        title: "",
        message: errorMsg,
      });
    },
  });
};
export const useGetTelegramIntegration = (agentId?: string) => {
  const { token } = useContext(IntegrationContext);
  return useQuery({
    queryFn: () =>
      axios.get<unknown, AxiosResponse<TelegramAgentIntegrationResponse>>(
        `${ENV.VITE_TELEGRAM_INTEGRATIONS}/integrate/telegram/${agentId}`,
        { headers: { Authorization: token } }
      ),
    queryKey: [QueryKeys.AGENT_INTEGRATIONS_TELEGRAM, agentId],
    enabled: !!agentId,
    staleTime: 60 * 1000,
    retry: 0,
    refetchOnWindowFocus: false,

    select: (response: AxiosResponse<TelegramAgentIntegrationResponse>) => {
      const { integrations, ...data } = response.data;
      const telegram = integrations?.find(
        (integration) => integration.integration_type === "TELEGRAM"
      );
      return { ...data, integration_id: telegram?.integration_id };
    },
  });
};
type IntegrationAPIError = AxiosError<{ error?: string }>;
export const useUpdateTelegramIntegration = () => {
  const { token } = useContext(IntegrationContext);
  const { showToast } = useToast();
  return useMutation({
    mutationFn: ({
      integrationId,
      payload,
    }: {
      integrationId: string;
      payload: { telegram_api_key: string; agent_id: string };
    }) =>
      axios.put(
        `${ENV.VITE_TELEGRAM_INTEGRATIONS}/integrate/telegram/${integrationId}`,
        payload,
        { headers: { Authorization: token } }
      ),
    onError: (error: IntegrationAPIError) => {
      const errorMsg =
        error.response?.data.error || error.message || "Something went wrong";

      showToast({ title: "", message: errorMsg });
    },
  });
};
export const TelegramIntegrations: React.FC = () => {
  const { id } = useAgentConfig();
  const { data } = useWizard(id);
  const {
    data: integrationData,
    isFetching: isLoadingIntegrationData,
    refetch,
  } = useGetTelegramIntegration(id);

  const { mutateAsync: add, isPending: isAdding } = useAddTelegramIntegration();
  const { mutateAsync: update, isPending: isUpdating } =
    useUpdateTelegramIntegration();

  const isEditMode = integrationData;

  const ID = useId();

  const methods = useForm<TelegramIntegrationCreate>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: {
      telegram_api_key: "",
    },
  });

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { principalId } = useWalletState();
  const { showToast } = useToast();
  const onSubmitHandler: SubmitHandler<TelegramIntegrationCreate> = async (
    values
  ) => {
    const uuid = uuidv4();
    const payload: TelegramIntegrationCreate = {
      ...values,
      agent_id: id,
      agent_name: data?.name ?? "",
      agent_owner: principalId,
      integration_id: uuid,
      prompt: data?.biography ?? "",
    };
    try {
      if (isEditMode) {
        const res = await update({
          integrationId: uuid,
          payload,
        });
        if (res) {
          showToast({
            title: "",
            message: "Telegram integration updated",
          });
          refetch();
        }
      } else {
        const res = await add(payload);
        if (res) {
          showToast({
            title: "",
            message: "Telegram integration added",
          });
          refetch();
        }
      }
      onClose();
    } catch {
      refetch();
      onClose();
    }
  };

  const onClickHandler = () => {
    onOpen();
  };

  useEffect(() => {
    if (integrationData && integrationData.integration_id) {
      methods.reset({ ...integrationData.credentials });
    }
  }, [integrationData, methods]);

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
                  <FieldWrapper label="Telegram API key from Botfather">
                    <InputWrapper name="telegram_api_key">
                      <Input
                        {...methods.register("telegram_api_key", {
                          required: "Required",
                        })}
                        placeholder="Telegram API key from Botfather"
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
              isDisabled={isLoadingIntegrationData}
            >
              Connect Telegram
              {isAdding ||
                (isUpdating && <Spinner size={"sm"} ml={2}></Spinner>)}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <IntegrationCard
        isLoading={isLoadingIntegrationData}
        title="Telegram"
        icon={BiLogoTelegram}
        onClickButton={onClickHandler}
        buttonLabel={integrationData ? "Edit" : "Connect"}
      ></IntegrationCard>
    </>
  );
};
