import React, { useId } from "react";
import { Flex, Icon, Input } from "@chakra-ui/react";
import { FiUpload } from "react-icons/fi";
import { useToast } from "@core/shared";

import { ToastTypes } from "@core/types";

import { isFunction } from "lodash";

export const MAX_FILE_SIZE = 0.5 * 1024 * 1024;

export const CustomImageUploader: React.FC<{
  onReady: (image: string) => void;
}> = ({ onReady }) => {
  const id = useId();
  const { showToast } = useToast();
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        e.target.value = "";
        showToast({
          message: `Maximum size allowed is 500kb`,
          title: "Error",
          type: ToastTypes.error,
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          canvas.width = 200;
          canvas.height = 200;
          const size = Math.min(img.width, img.height);
          const offsetX = (img.width - size) / 2;
          const offsetY = (img.height - size) / 2;
          ctx.drawImage(img, offsetX, offsetY, size, size, 0, 0, 200, 200);
          const croppedBase64 = canvas.toDataURL("image/png");
          if (isFunction(onReady)) {
            onReady(croppedBase64);
          }
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <Flex
        boxSize="55px"
        bg="theme.secondary"
        borderRadius="50%"
        as="label"
        htmlFor={id}
        cursor="pointer"
        justifyContent="center"
        alignItems="center"
        transition="all ease .2s"
        position={"relative"}
        border={"solid 2px"}
        borderColor={"transparent"}
        _hover={{
          bg: "theme.green.500",
        }}
      >
        <Icon as={FiUpload} />
        <Input
          type="file"
          accept="image/*"
          display="none"
          id={id}
          onChange={handleImageChange}
        />
      </Flex>
    </>
  );
};
