import { Box, Input, type BoxProps } from "@chakra-ui/react";
import { ToastTypes } from "@core/types";
import { formatFileSize } from "@core/utils";
import { useId, type ReactElement } from "react";
import { useToast } from "../../hooks";
import isFunction from "lodash/isFunction";

type ImageUploaderProps = {
  maxMb?: number;
  onReady: (image: string) => void;
  boxProps?: BoxProps;
  children: ReactElement;
  height?: number;
  width?: number;
  accept?: string;
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  boxProps = {},
  children,
  accept = "image/*",
  onReady,
  height = 100,
  maxMb = 1,
  width = 100,
}) => {
  const id = useId();
  const { showToast } = useToast();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = maxMb * 1024 * 1024;
    if (file.size > maxSize) {
      e.target.value = "";
      showToast({
        message: `Maximum size allowed is ${formatFileSize(maxSize)}`,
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

        canvas.width = width;
        canvas.height = height;

        // Aspect ratio logic to crop properly
        const targetAspect = width / height;
        const imgAspect = img.width / img.height;

        let srcX = 0,
          srcY = 0,
          srcW = img.width,
          srcH = img.height;

        if (imgAspect > targetAspect) {
          // Crop left and right
          srcW = img.height * targetAspect;
          srcX = (img.width - srcW) / 2;
        } else {
          // Crop top and bottom
          srcH = img.width / targetAspect;
          srcY = (img.height - srcH) / 2;
        }

        ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, width, height);

        const croppedBase64 = canvas.toDataURL("image/png");
        if (isFunction(onReady)) {
          onReady(croppedBase64);
        }
      };
      img.src = reader.result as string;
    };

    reader.readAsDataURL(file);
  };

  return (
    <Box {...boxProps} as="label" position="relative" htmlFor={id}>
      <Input
        onChange={handleImageChange}
        hidden
        type="file"
        id={id}
        accept={accept}
      />
      {children}
    </Box>
  );
};
