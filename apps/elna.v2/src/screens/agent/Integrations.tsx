import { Box, Flex, Input, Select, useDisclosure } from "@chakra-ui/react";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { GiNestedHexagons } from "react-icons/gi";
import { MODELS } from "../../const/agent";
import type { WizardFormInputs } from "@core/types";
import { useFormContext } from "react-hook-form";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { MdIntegrationInstructions } from "react-icons/md";
import { XIntegration } from "./XIntegration";
import { TelegramIntegrations } from "./TelegramIntegration";
import { IntegrationCard } from "./IntegrationCard";
import { FaDiscord, FaRobot } from "react-icons/fa6";
import { useCallback, useEffect, useState } from "react";
import { CoveredLoader, getAccess, useWalletState } from "@core/shared";
import { IntegrationContext } from "./context";

const DEFAULT_MODEL = {
  platform: "Openai",
  modelName: MODELS.Openai[0],
};

export const Integrations: React.FC = () => {
  const { register, getValues, watch } = useFormContext<WizardFormInputs>();
  const platform = getValues()["modelDetails"]?.[0]?.platform ?? "Openai";
  const model = platform as keyof typeof MODELS;
  watch(["modelDetails"]);
  const validate = (value: string) => {
    const values = getValues();
    if (values.modelDetails && values.modelDetails[0]) {
      const model = values.modelDetails[0];
      if (
        model.modelName !== DEFAULT_MODEL.modelName ||
        model.platform !== DEFAULT_MODEL.platform
      ) {
        if (value && value.trim()) {
          return !0;
        }
        return "API Key is required";
      }
    }
  };
  const { principalId } = useWalletState();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [token, setToken] = useState("");
  const getAccesToken = useCallback(async () => {
    onOpen();
    getAccess(principalId, !0)
      .then((res) => {
        onClose();

        if (res) {
          setToken(res);
        }
      })
      .catch(() => {
        getAccesToken();
      });
  }, [onClose, onOpen, principalId]);
  useEffect(() => {
    if (token || isOpen || !principalId) return;
    getAccesToken();
  }, [getAccesToken, isOpen, onOpen, principalId, token]);

  if (isOpen || !token) {
    return <CoveredLoader />;
  }
  return (
    <IntegrationContext.Provider
      value={{
        token,
      }}
    >
      <Box w="100%">
        <Box w="100%">
          <FieldWrapper label="Select model" icon={GiNestedHexagons}>
            <Flex direction={"column"} w="100%">
              <Flex direction={"row"} gap={3}>
                <Flex>
                  <Select
                    {...register("modelDetails.0.platform")}
                    placeholder=""
                    defaultValue={"Openai"}
                  >
                    {Object.keys(MODELS).map((name) => {
                      return (
                        <option value={name} key={name}>
                          {name}
                        </option>
                      );
                    })}
                  </Select>
                </Flex>
                <Flex>
                  <Select
                    {...register("modelDetails.0.modelName")}
                    placeholder=""
                  >
                    {model &&
                      MODELS[model].map((item) => {
                        return (
                          <option value={item} key={item}>
                            {item}
                          </option>
                        );
                      })}
                  </Select>
                </Flex>
              </Flex>
              <Flex mt={5}>
                <InputWrapper name="modelDetails.0.apiKey">
                  <Input
                    placeholder="API Key"
                    {...register("modelDetails.0.apiKey", {
                      validate: validate,
                    })}
                  />
                </InputWrapper>
              </Flex>
            </Flex>
          </FieldWrapper>
        </Box>

        <Box w="100%" mt={5}>
          <FieldWrapper
            label="Available integrations"
            icon={MdIntegrationInstructions}
          >
            <Flex direction={"column"} w="100%">
              <Flex w="100%">
                <XIntegration />
              </Flex>
              <Flex mt={4}>
                <TelegramIntegrations />
              </Flex>
            </Flex>
          </FieldWrapper>
        </Box>

        <Box w="100%" mt={8}>
          <FieldWrapper label="Coming Soon" icon={MdIntegrationInstructions}>
            <Flex direction={"column"} w="100%">
              <Flex w="100%">
                <IntegrationCard
                  title="Dicord"
                  isEnabled={!1}
                  buttonLabel="Coming Soon"
                  icon={FaDiscord}
                ></IntegrationCard>
              </Flex>
              <Flex mt={4}>
                <IntegrationCard
                  title="Trading Bot"
                  isEnabled={!1}
                  icon={FaRobot}
                  buttonLabel="Coming Soon"
                ></IntegrationCard>
              </Flex>
            </Flex>
          </FieldWrapper>
        </Box>
      </Box>
    </IntegrationContext.Provider>
  );
};
