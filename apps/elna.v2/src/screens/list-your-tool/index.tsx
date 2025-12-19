import {
  Button,
  Flex,
  Input,
  Spinner,
  Textarea,
  useDisclosure,
} from "@chakra-ui/react";

import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { FaGithub } from "react-icons/fa6";
import { FiTag } from "react-icons/fi";
import { PiPresentationFill } from "react-icons/pi";
import { BsImage, BsLifePreserver } from "react-icons/bs";
import { VscSymbolNamespace } from "react-icons/vsc";
import { MdNotes } from "react-icons/md";
import { CoverImageUploader, IconUploader } from "./IconUploader";
import type { ToolFormInputs } from "@core/types";
import { IoMdImage } from "react-icons/io";
import {
  useGetUserRequests,
  useToast,
  useToolSubmisson,
  useUploadAsset,
  useWalletState,
} from "@core/shared";
import { Principal } from "@dfinity/principal";
import { v4 as uuidv4 } from "uuid";
import { noop } from "lodash";
import { DeveloperRequestForm } from "../../components/DeveloperRquestForm";

export const ListYourTool: React.FC = () => {
  const methods = useForm<ToolFormInputs>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: {},
  });
  const { principalId, isDeveloper, isFetchingRoles } = useWalletState();
  const { showToast } = useToast();
  const { mutateAsync } = useToolSubmisson();
  const { mutateAsync: uploadAsset } = useUploadAsset();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const onSubmit: SubmitHandler<ToolFormInputs> = async (values) => {
    if (
      !isOpen &&
      values.icon &&
      values.icon[0] &&
      values.coverImage &&
      values.coverImage[0]
    ) {
      onOpen();
      const [icon, cover] = await Promise.all([
        uploadAsset({
          owner: Principal.fromText(principalId),
          asset: values.icon[0],
        }),
        uploadAsset({
          owner: Principal.fromText(principalId),
          asset: values.coverImage[0],
        }),
      ]);
      if (!icon || !cover) {
        return showToast({
          message: "Failed to upload image!",
          title: "'",
        });
      }
      const res = await mutateAsync({
        ...values,
        icon: [icon],
        coverImage: [cover],
        principal: Principal.fromText(principalId),
        id: uuidv4(),
        status: { pending: null },
        demoUrl: values.demoUrl,
        presentationUrl: values.presentationUrl,
      });
      if (res) {
        showToast({
          title: "",
          message: "Tool submitted successfully",
        });
        methods.reset({});
      } else {
        showToast({
          title: "",
          message: "Failed to upload tool",
        });
      }
      onClose();
    }
  };

  const URL_PATTERN = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,6}(:\d+)?(\/\S*)?$/i;
  const { isDeveloperAccessRequested, status } = useGetUserRequests();
  if (!isDeveloper && isDeveloperAccessRequested && !isFetchingRoles) {
    return (
      <Flex
        minH={"300px"}
        w="100%"
        justifyContent={"center"}
        alignItems={"center"}
        direction={"column"}
      >
        <Flex fontWeight={"500"} fontSize={20}>
          Developer Access Requested
        </Flex>
        <Flex
          textTransform={"capitalize"}
          color={status === "rejected" ? "red.500" : ""}
        >
          {status}
        </Flex>
      </Flex>
    );
  }
  return (
    <Flex w="100%">
      <FormProvider {...methods}>
        <Flex
          maxW={500}
          mx={"auto"}
          direction={"column"}
          w="100%"
          as="form"
          onSubmit={methods.handleSubmit(onSubmit)}
          position={"relative"}
        >
          {!isFetchingRoles && !isDeveloper && !isDeveloperAccessRequested && (
            <DeveloperRequestForm isOpen={true} onClose={noop} />
          )}

          <Flex direction={"column"}>
            <Flex fontWeight={"bold"} fontSize={18}>
              Create tool
            </Flex>
            <Flex opacity={0.6}>Please provide details about your tools.</Flex>
          </Flex>
          <Flex mt={5}>
            <FieldWrapper label="Tool Name" icon={VscSymbolNamespace}>
              <InputWrapper name="name">
                <Input
                  placeholder="Tool Name"
                  {...methods.register("name", {
                    required: "Tool name is required",
                    maxLength: {
                      value: 30,
                      message: "Maximum length should be 30",
                    },
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Icon" icon={IoMdImage}>
              <IconUploader />
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Cover Image" icon={BsImage}>
              <CoverImageUploader />
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Tool Description" icon={MdNotes}>
              <InputWrapper name="description">
                <Textarea
                  placeholder="Describe your tool"
                  {...methods.register("description", {
                    required: "Description is required",
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Tool Repository Link" icon={FaGithub}>
              <InputWrapper name="projectUrl">
                <Input
                  placeholder="Repository URL"
                  {...methods.register("projectUrl", {
                    required: "Repository link is required",
                    pattern: {
                      value: URL_PATTERN,
                      message: "Enter a valid URL",
                    },
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Category" icon={FiTag}>
              <InputWrapper name="category">
                <Input
                  placeholder="Enter category"
                  {...methods.register("category", {
                    required: "Category is required",
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Demo URL" icon={PiPresentationFill}>
              <InputWrapper name="demoUrl.0">
                <Input
                  placeholder="Demo URL"
                  {...methods.register("demoUrl.0", {
                    pattern: {
                      value: URL_PATTERN,
                      message: "Enter a valid URL",
                    },
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>

          <Flex mt={5}>
            <FieldWrapper label="Presentation URL" icon={BsLifePreserver}>
              <InputWrapper name="presentationUrl.0">
                <Input
                  placeholder="Presentation URL"
                  {...methods.register("presentationUrl.0", {
                    pattern: {
                      value: URL_PATTERN,
                      message: "Enter a valid URL",
                    },
                  })}
                />
              </InputWrapper>
            </FieldWrapper>
          </Flex>
          <Flex mt={5} justifyContent={"flex-end"}>
            <Button type="submit" isDisabled={isOpen}>
              Create Tool
              {isOpen && <Spinner ml={2} size={"sm"} />}
            </Button>
          </Flex>
        </Flex>
      </FormProvider>
    </Flex>
  );
};
