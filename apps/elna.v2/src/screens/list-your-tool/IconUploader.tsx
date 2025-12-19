import { Flex, Icon, Image } from "@chakra-ui/react";
import { ImageUploader } from "@core/shared";
import { MdOutlineFileUpload } from "react-icons/md";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import type { ToolFormInputs } from "@core/types";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";
export const IconUploader: React.FC = () => {
  const name = "icon.0";
  const { setValue, getValues, watch, register } =
    useFormContext<ToolFormInputs>();
  const onLoadIcon = (image: string) => {
    if (image) {
      setValue(name, image, {
        shouldDirty: !0,
        shouldTouch: !0,
        shouldValidate: !0,
      });
    }
  };

  const image = (getValues()["icon"] ?? [])[0];

  watch([name]);
  useEffect(() => {
    register(name, {
      required: "Project icon is required",
    });
  }, [register]);
  return (
    <Flex direction={"row"} gap={5}>
      <Flex w="100%" direction={"column"}>
        <InputWrapper name={name}>
          <Flex>
            <ImageUploader
              boxProps={{
                boxSize: "60px",
                borderRadius: "50%",
              }}
              height={96}
              width={96}
              maxMb={1}
              onReady={onLoadIcon}
            >
              <Flex
                bg="theme.secondary"
                boxSize={"100%"}
                borderRadius={"50%"}
                justifyContent={"center"}
                alignItems={"center"}
                cursor={"pointer"}
                transition={"all ease .2s"}
                _hover={{
                  opacity: 0.8,
                }}
              >
                {!image && <Icon fontSize={20} as={MdOutlineFileUpload} />}
                {image && <Image borderRadius={"inherit"} src={image} />}
              </Flex>
            </ImageUploader>
          </Flex>
        </InputWrapper>
        <Flex mt={2}>Size 96x96</Flex>
      </Flex>
    </Flex>
  );
};

export const CoverImageUploader: React.FC = () => {
  const name = "coverImage.0";
  const { setValue, getValues, watch, register } =
    useFormContext<ToolFormInputs>();
  const onLoadIcon = (image: string) => {
    if (image) {
      setValue(name, image, {
        shouldDirty: !0,
        shouldTouch: !0,
        shouldValidate: !0,
      });
    }
  };

  const image = (getValues()["coverImage"] ?? [])[0];

  watch([name]);
  useEffect(() => {
    register(name, {
      required: "Project cover image is required",
    });
  }, [register]);
  return (
    <Flex direction={"row"} gap={5} w="100%">
      <Flex w="100%" direction={"column"}>
        <InputWrapper name={name}>
          <Flex>
            <ImageUploader
              boxProps={{
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: 0,
              }}
              height={500}
              width={800}
              maxMb={1}
              onReady={onLoadIcon}
            >
              <Flex
                bg="theme.secondary"
                boxSize={"100%"}
                borderRadius={3}
                justifyContent={"center"}
                alignItems={"center"}
                cursor={"pointer"}
                transition={"all ease .2s"}
                _hover={{
                  opacity: 0.8,
                }}
              >
                {!image && <Icon fontSize={20} as={MdOutlineFileUpload} />}
                {image && <Image borderRadius={"inherit"} src={image} />}
              </Flex>
            </ImageUploader>
          </Flex>
        </InputWrapper>
        <Flex mt={2}>Size 800x500</Flex>
      </Flex>
    </Flex>
  );
};
