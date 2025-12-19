import {
  Alert,
  AlertIcon,
  Box,
  Button,
  chakra,
  Flex,
  Icon,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useDisclosure,
} from "@chakra-ui/react";
import { IoIosPaper } from "react-icons/io";
import { MdIntegrationInstructions } from "react-icons/md";
import { IoCreate } from "react-icons/io5";
import { useForm, FormProvider, type SubmitHandler } from "react-hook-form";
import {
  QueryKeys,
  VisibilityOptions,
  type VisibilityType,
  type WizardFormInputs,
} from "@core/types";

import {
  AuthGuard,
  ProfileUpdateGuard,
  useAddWizard,
  useToast,
  useUploadAsset,
  useWalletState,
  useWizard,
} from "@core/shared";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import { DEFAULT_VALUES_FORM } from "../../const/agent";
import { useQueryClient } from "@tanstack/react-query";
import { Knoweldge } from "./Knoweldge";
import { Persona } from "./Persona";
import { Preview } from "./Preview";
import { Integrations } from "./Integrations";
import noop from "lodash/noop";
import { Principal } from "@dfinity/principal";

export const Agent: React.FC = () => {
  const { principalId, profileActive, isConnecting } = useWalletState();
  const navigate = useNavigate({ from: "/agent/$id" });
  const queryClient = useQueryClient();
  const {
    isOpen: isFormLoading,
    onOpen: startFormSubmission,
    onClose: stopSubmission,
  } = useDisclosure();
  const { id, isTokenized, isEditMode } = useAgentConfig();
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { data, isFetching } = useWizard(id);
  const { showToast } = useToast();
  const methods = useForm<WizardFormInputs>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: DEFAULT_VALUES_FORM as WizardFormInputs,
  });

  useEffect(() => {
    if (isEditMode && data) {
      const vivibility = Object.keys(data?.visibility ?? {})[0];
      methods.reset({
        ...data,
        visibility: vivibility as VisibilityOptions,
        isEditMode: !0,
      });
    } else {
      methods.reset(DEFAULT_VALUES_FORM as WizardFormInputs);
    }
    setTabIndex(0);
  }, [data, methods, isEditMode]);

  const { mutate: addWizard } = useAddWizard();
  const { mutateAsync: uploadAsset } = useUploadAsset();
  const [uid, setId] = useState<number>(1);
  const handleSubmit: SubmitHandler<WizardFormInputs> = async (data) => {
    const id = data?.isEditMode ? data.id : uuidv4();
    startFormSubmission();

    if (data.avatar && data.avatar.indexOf("base64") > -1) {
      const assetId = await uploadAsset({
        owner: Principal.fromText(principalId),
        asset: data.avatar,
      });

      if (assetId) {
        data.avatar = assetId;
      } else {
        return showToast({
          message: "Failed to upload image",
          title: "",
        });
      }
    }

    addWizard(
      {
        ...data,
        id,
        userId: principalId,
        visibility: { [data.visibility]: null } as VisibilityType,
      },
      {
        onSuccess: (res) => {
          setId(new Date().getTime());
          stopSubmission();
          if (res && Number(res.status) === 200) {
            navigate({ to: `/agent/${id}` });
          }
          // onClickNext();
          queryClient.invalidateQueries({
            queryKey: [QueryKeys.WIZARD_DETAIL, id],
          });
          queryClient.invalidateQueries({
            queryKey: [QueryKeys.WIZARDS],
          });
        },
        onError: () => {
          setId(new Date().getTime());
          stopSubmission();
        },
      }
    );
  };

  const onClickNext = () => {
    setTabIndex((prev) => Math.min(2, prev + 1));
  };

  const isDirty = methods.formState.isDirty;

  return (
    <AuthGuard>
      <FormProvider {...methods}>
        <Flex direction={"column"} w="100%">
          {isEditMode && <Preview />}
          <Box
            w="100%"
            mx="auto"
            maxW={600}
            position={"relative"}
            bg="theme.background"
            p={{ base: 0, md: 15 }}
            borderRadius={15}
            as="form"
            onSubmit={methods.handleSubmit(handleSubmit)}
          >
            {isFetching ||
              (isFormLoading && (
                <Box
                  bg="theme.background"
                  position={"absolute"}
                  inset={0}
                  zIndex={1}
                  opacity={0.5}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <Spinner size={"lg"} />
                </Box>
              ))}
            <Box
              w="100%"
              fontSize={22}
              fontWeight={"600"}
              borderColor={"theme.dark.100"}
            >
              {isEditMode ? null : "Create your AI agent"}
            </Box>

            <Box w="100%">
              <Box w="100%">
                <Tabs index={tabIndex}>
                  <TabList>
                    <Tab fontSize={16} onClick={() => setTabIndex(0)}>
                      <Icon as={IoCreate} mr={2} />
                      <chakra.span
                        display={{
                          base: tabIndex === 0 ? "flex" : "none",
                          md: "flex",
                        }}
                      >
                        Persona
                      </chakra.span>
                    </Tab>
                    <Tab
                      isDisabled={!isEditMode}
                      fontSize={16}
                      onClick={() => setTabIndex(1)}
                    >
                      <Icon as={IoIosPaper} mr={2} />
                      <chakra.span
                        display={{
                          base: tabIndex === 1 ? "flex" : "none",
                          md: "flex",
                        }}
                      >
                        Knowledge
                      </chakra.span>
                    </Tab>
                    <Tab
                      isDisabled={!isEditMode}
                      fontSize={16}
                      onClick={() => setTabIndex(2)}
                    >
                      <Icon as={MdIntegrationInstructions} mr={2} />
                      <chakra.span
                        display={{
                          base: tabIndex === 2 ? "flex" : "none",
                          md: "flex",
                        }}
                      >
                        Integrations
                      </chakra.span>
                    </Tab>
                  </TabList>

                  <TabPanels>
                    <TabPanel>
                      {isTokenized && (
                        <Box w="100%" mb={4}>
                          <Alert status="warning" borderRadius={10}>
                            <AlertIcon />
                            Can't change name and avatar for tokenized agent
                          </Alert>
                        </Box>
                      )}
                      <Persona key={uid} />
                    </TabPanel>
                    <TabPanel>{tabIndex === 1 && <Knoweldge />}</TabPanel>
                    <TabPanel>{tabIndex === 2 && <Integrations />}</TabPanel>
                  </TabPanels>
                </Tabs>
              </Box>
            </Box>
            <Box w="100%">
              <Flex gap={3} justifyContent={"flex-end"}>
                {isEditMode && (
                  <Button variant={"outline"} onClick={onClickNext}>
                    Next
                  </Button>
                )}
                <Button type="submit" isDisabled={!isDirty}>
                  {isEditMode ? "Update" : "Create"}
                </Button>
              </Flex>
            </Box>
          </Box>
        </Flex>
        {!isConnecting && !profileActive && (
          <ProfileUpdateGuard onClose={noop} />
        )}
      </FormProvider>
    </AuthGuard>
  );
};
