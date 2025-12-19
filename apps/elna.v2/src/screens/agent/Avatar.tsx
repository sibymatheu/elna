import { RiUserSmileLine } from "react-icons/ri";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { AVATAR_IMAGES } from "../../const/avatars";
import {
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useDisclosure,
  Image,
  type ModalProps,
  Icon,
} from "@chakra-ui/react";
import { ElnaAvatar, useWizard } from "@core/shared";
import isFunction from "lodash/isFunction";
import { useFormContext } from "react-hook-form";
import { type WizardFormInputs } from "@core/types";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { useEffect, useMemo, useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import { CustomImageUploader } from "./CustomImageUploader";
import { useAgentConfig } from "../../hooks/useAgentConfig";

const ICONS_TO_SHOW = 5;

type Optional = {
  img: string;
  id: string;
  type: "u" | "c";
};
type AvtarId = string | Optional;
const Avatar: React.FC<{
  id: AvtarId;
  onSelectImage: (id: string) => void;
  selected: string;
}> = ({ id, onSelectImage, selected }) => {
  if (typeof id === "string") {
    const isSelected = id === selected;
    return (
      <ElnaAvatar
        borderRadius={"50%"}
        assetId={id}
        boxSize={"55px"}
        onClick={() => onSelectImage(id)}
        wrapper={{
          cursor: "pointer",
          border: "solid 3px",
          transition: "all ease .2s",
          borderColor: isSelected ? "theme.green.500" : "transparent",
          _hover: {
            borderColor: "theme.green.500",
          },
        }}
      />
    );
  } else {
    const isSelected = id.img === selected;
    return (
      <Image
        src={id.img}
        borderRadius={"50%"}
        border={"solid 3px"}
        borderColor={isSelected ? "theme.green.500" : "transparent"}
        boxSize={"55px"}
        onClick={() => onSelectImage(id.img)}
        _hover={{
          borderColor: "theme.green.500",
        }}
      />
    );
  }
};

const ImageCollection: React.FC<
  Omit<ModalProps, "children"> & {
    onSelect?: (id: string) => void;
    value: string;
  }
> = ({ onSelect, value, ...props }) => {
  const onSelectImage = (id: string) => {
    if (isFunction(onSelect)) {
      onSelect(id);
      props.onClose();
    }
  };

  return (
    <Modal isCentered {...props}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Select Avatar</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Flex
            direction={"row"}
            flexWrap={"wrap"}
            gap={2}
            maxHeight={350}
            overflowY={"scroll"}
          >
            {AVATAR_IMAGES.slice(ICONS_TO_SHOW, AVATAR_IMAGES.length).map(
              (item) => {
                return (
                  <Avatar
                    selected={value}
                    id={item}
                    onSelectImage={onSelectImage}
                    key={item}
                  />
                );
              }
            )}
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
export const AvatarSelection: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [uploaded, setUploaded] = useState<string>("");
  const { setValue, getValues, watch, register } =
    useFormContext<WizardFormInputs>();
  const onSelectImage = (imageId: string, dirty: boolean = true) => {
    if (imageId) {
      setValue("avatar", imageId, {
        shouldDirty: dirty,
        shouldValidate: !0,
      });
    }
  };
  const avatar = getValues()["avatar"];
  watch(["avatar"]);

  const onReady = (image: string) => {
    if (image) {
      onSelectImage(image);
      setUploaded(image);
    }
  };

  useEffect(() => {
    register("avatar", {
      required: { value: true, message: "Avatar is required" },
    });
  }, [register]);
  const { id } = useAgentConfig();
  const { data } = useWizard(id);

  const AVATARS = useMemo(() => {
    return AVATAR_IMAGES.filter((item) => item !== data?.avatar);
  }, [data?.avatar]);
  return (
    <FieldWrapper
      icon={RiUserSmileLine}
      label="Avatar"
      description="Choose an avatar or upload your own (Maximum size of 500kb)."
    >
      <InputWrapper name="avatar">
        <ImageCollection
          onSelect={onSelectImage}
          onClose={onClose}
          isOpen={isOpen}
          value={avatar}
        />

        <Flex direction={"row"} flexWrap={"wrap"} gap={2}>
          <CustomImageUploader onReady={onReady} />
          {uploaded && (
            <Image
              src={uploaded}
              borderRadius={"50%"}
              border={"solid 3px"}
              borderColor={
                avatar === uploaded ? "theme.green.500" : "transparent"
              }
              boxSize={"55px"}
              onClick={() => onSelectImage(uploaded)}
              _hover={{
                borderColor: "theme.green.500",
              }}
            />
          )}

          {data && data.avatar && (
            <Flex position={"relative"}>
              <Avatar
                selected={avatar}
                id={data.avatar}
                onSelectImage={() => onSelectImage(data?.avatar, !1)}
                key={data.avatar}
              />
              <Flex
                alignItems={"center"}
                justifyContent={"center"}
                position={"absolute"}
                borderRadius={"50%"}
                boxSize={"25px"}
                bg="theme.background"
                right={0}
                bottom={0}
                pointerEvents={"none"}
              >
                <Icon
                  as={IoCheckmarkCircle}
                  fontSize={25}
                  color={"theme.green.500"}
                />
              </Flex>
            </Flex>
          )}
          {AVATARS.slice(0, ICONS_TO_SHOW).map((item, index) => {
            return (
              <Avatar
                selected={avatar}
                id={item}
                onSelectImage={onSelectImage}
                key={index}
              />
            );
          })}
          <Flex
            boxSize={"55px"}
            bg="theme.secondary"
            borderRadius={"50%"}
            justifyContent={"center"}
            alignItems={"center"}
            cursor={"pointer"}
            userSelect={"none"}
            onClick={onOpen}
            transition={"all ease .2s"}
            _hover={{
              opacity: 0.6,
            }}
          >
            +{AVATAR_IMAGES.length - ICONS_TO_SHOW}
          </Flex>
        </Flex>
      </InputWrapper>
    </FieldWrapper>
  );
};
