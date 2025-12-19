import {
  Box,
  Button,
  Flex,
  Icon,
  Input,
  Spinner,
  Textarea,
  useDisclosure,
} from "@chakra-ui/react";
import { useForm, FormProvider, type SubmitHandler } from "react-hook-form";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import {
  ConfirmBox,
  useGetUserRequests,
  useProfileUpdater,
  useRole,
  useToast,
  useWalletState,
} from "@core/shared";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@core/types";
import { useEffect } from "react";
import { HiUser } from "react-icons/hi2";
import { BsTwitterX } from "react-icons/bs";
import type { BackendIDL } from "@core/canisters";
import { PiNotepadFill } from "react-icons/pi";
import { MdOutlineAssistant } from "react-icons/md";
import { LuCodeXml } from "react-icons/lu";
import { RiAdminLine } from "react-icons/ri";
import { IoCodeSlashSharp } from "react-icons/io5";
import { DeveloperRequestForm } from "../../components/DeveloperRquestForm";
export const MyProfile: React.FC = () => {
  const { isDeveloper, isAdmin, isFetchingRoles } = useRole();
  const methods = useForm<BackendIDL.UserProfile>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: { alias: "", bio: [], xHandle: [] },
  });
  const { isOpen: isEditMode, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isLoading,
    onOpen: start,
    onClose: stop,
  } = useDisclosure({ defaultIsOpen: !1 });
  const { profile, profileActive, refetchProfile, principalId } =
    useWalletState();
  const { mutateAsync: update } = useProfileUpdater();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const handleSubmit: SubmitHandler<BackendIDL.UserProfile> = async (
    values
  ) => {
    start();

    const res = await update({
      ...values,
      mode: profileActive ? "update" : "add",
    });
    queryClient.invalidateQueries({
      queryKey: [QueryKeys.WIZARDS],
    });
    queryClient.invalidateQueries({
      queryKey: [QueryKeys.WIZARD_DETAIL],
    });
    refetchProfile();

    if (res && typeof res === "string") {
      showToast({
        message: res,
        title: "",
      });
    }
    stop();
    onClose();
  };

  useEffect(() => {
    if (profile && profile !== null) {
      methods.reset(profile);
    }
  }, [methods, profile]);

  const twitterUrlRegex =
    /^https?:\/\/(www\.)?(twitter\.com|x\.com)\/[A-Za-z0-9_]{1,15}$/;

  const validateTwitterUsername = (value: string = "") => {
    if (!value || !value.trim()) {
      return;
    }
    const isValid = twitterUrlRegex.test(value.trim());
    return (
      isValid ||
      "Enter a valid Twitter profile URL (e.g. https://twitter.com/username)"
    );
  };

  const {
    isOpen: showConfirm,
    onClose: closeConfirm,
    onOpen: openConfirm,
  } = useDisclosure();
  const onClickCancel = () => {
    if (methods.formState.isDirty) {
      return openConfirm();
    }
    onClose();
  };

  const onDiscardChannges = () => {
    if (profile && profile !== null) {
      methods.reset(profile);
    }
    onClose();
    closeConfirm();
  };

  const {
    isOpen: showForm,
    onOpen: openDeveloperForm,
    onClose: closeDeveloperForm,
  } = useDisclosure();

  const { isDeveloperAccessRequested, status } = useGetUserRequests();

  return (
    <Box w="100%">
      <DeveloperRequestForm isOpen={showForm} onClose={closeDeveloperForm} />
      <ConfirmBox
        key={showConfirm.toString()}
        isOpen={showConfirm}
        onClose={closeConfirm}
        title="Discard changes"
        onConfirm={onDiscardChannges}
        message="You have unsaved changes. Are you sure you want to discard them?"
      ></ConfirmBox>
      <Flex
        direction={"row"}
        w="100%"
        gap={5}
        flexWrap={{ base: "wrap", md: "initial" }}
      >
        <FormProvider {...methods}>
          <Flex
            w="100%"
            as="form"
            onSubmit={methods.handleSubmit(handleSubmit)}
            maxW={500}
            direction={"column"}
            order={{ base: 1, md: 0 }}
            mt={{ base: 5, md: 0 }}
          >
            <Flex direction={"column"} w="100%" position={"relative"}>
              {isLoading && (
                <Flex
                  bg="theme.background"
                  opacity={0.8}
                  position={"absolute"}
                  inset={0}
                  zIndex={1}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <Spinner />
                </Flex>
              )}
              <Box w="100%">
                <FieldWrapper
                  label="Alias"
                  icon={HiUser}
                  id="alias"
                  description="Your alias is a public name visible to others."
                  isRequired
                >
                  <InputWrapper name="alias">
                    <Input
                      id="alias"
                      isDisabled={!isEditMode}
                      placeholder="Alias name"
                      {...methods.register("alias", {
                        required: "Alias name is required",
                        maxLength: {
                          value: 15,
                          message: "Maximum length should be 15",
                        },
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Box>

              <Box w="100%" mt={4}>
                <FieldWrapper label="Principal ID" icon={HiUser} id="principal">
                  <Input id="alias" isDisabled value={principalId} />
                </FieldWrapper>
              </Box>

              <Box mt={4}>
                <FieldWrapper label="Handle" icon={BsTwitterX} id="xhandle">
                  <InputWrapper name="xHandle.0">
                    <Input
                      isDisabled={!isEditMode}
                      id="xhandle"
                      placeholder="X Handle"
                      {...methods.register("xHandle.0", {
                        validate: validateTwitterUsername,
                      })}
                    />
                  </InputWrapper>
                </FieldWrapper>
              </Box>
              <Box mt={4}>
                <FieldWrapper label="Bio" id="bio" icon={PiNotepadFill}>
                  <InputWrapper name="bio">
                    <Textarea
                      isDisabled={!isEditMode}
                      {...methods.register("bio.0")}
                      placeholder="Bio"
                    ></Textarea>
                  </InputWrapper>
                </FieldWrapper>
              </Box>
            </Flex>
            <Box w="100%" mt={4}>
              <Flex w="100% " gap={2} justifyContent={"flex-end"}>
                {!isEditMode && (
                  <Button
                    fontWeight={"400"}
                    variant={"outline"}
                    type="submit"
                    onClick={onOpen}
                  >
                    Edit Profile
                  </Button>
                )}
                {isEditMode && (
                  <Button onClick={onClickCancel} variant={"outline"}>
                    Cancel
                  </Button>
                )}
                {isEditMode && (
                  <Button
                    isDisabled={!methods.formState.isDirty || isLoading}
                    type="submit"
                  >
                    Update
                  </Button>
                )}
              </Flex>
            </Box>
          </Flex>
        </FormProvider>
        <Flex flex={"auto"} direction={"column"}>
          <Box fontSize={"18px"} fontWeight={"bold"}>
            Roles
          </Box>
          <Flex mt={3} gap={3}>
            <Flex
              direction={"row"}
              borderRadius={"8px"}
              alignItems={"center"}
              display={"inline-flex"}
              bg="theme.secondary"
              py={"3px"}
              px="10px"
              userSelect={"none"}
              opacity={0.8}
            >
              <Icon as={MdOutlineAssistant} mr={1} /> Creator
            </Flex>

            {isAdmin && (
              <Flex
                direction={"row"}
                borderRadius={"8px"}
                alignItems={"center"}
                display={"inline-flex"}
                bg="theme.secondary"
                py={"3px"}
                px="10px"
                userSelect={"none"}
                opacity={0.8}
              >
                <Icon as={RiAdminLine} mr={1} /> Admin
              </Flex>
            )}

            {isDeveloper && (
              <Flex
                direction={"row"}
                borderRadius={"8px"}
                alignItems={"center"}
                display={"inline-flex"}
                bg="theme.secondary"
                py={"3px"}
                px="10px"
                userSelect={"none"}
                opacity={0.8}
              >
                <Icon as={IoCodeSlashSharp} mr={1} /> Developer
              </Flex>
            )}
            {!isDeveloper &&
              !isFetchingRoles &&
              !isDeveloperAccessRequested && (
                <Button
                  onClick={openDeveloperForm}
                  leftIcon={<LuCodeXml />}
                  variant={"outline"}
                >
                  Request for developer access
                </Button>
              )}

            {!isDeveloper && !isFetchingRoles && isDeveloperAccessRequested && (
              <Button leftIcon={<LuCodeXml />} variant={"outline"} isDisabled>
                Developer Access Requested - {status}
              </Button>
            )}
          </Flex>
        </Flex>
      </Flex>
    </Box>
  );
};
