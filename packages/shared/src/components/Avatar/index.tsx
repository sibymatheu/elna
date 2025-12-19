import { Box, Image, type BoxProps } from "@chakra-ui/react";
import PlaceholderImage from "../../assets/placeholder.png";
import { useGetImageById } from "../../hooks";
import type { ReactNode } from "react";

export const ElnaAvatar: React.FC<
  BoxProps & {
    boxSize: number | string;
    assetId: string | undefined;
    children?: ReactNode;
    shouldFetch?: boolean;
    wrapper?: BoxProps;
  }
> = ({
  boxSize,
  assetId,
  children,
  shouldFetch = !0,
  wrapper = {},
  ...props
}) => {
  const { asset } = useGetImageById(
    shouldFetch && assetId ? assetId : undefined
  );
  return (
    <Box boxSize={boxSize} position={"relative"} {...props} {...wrapper}>
      <Image
        data-id={assetId}
        boxSize={boxSize}
        src={asset?.asset}
        borderRadius={10}
        {...props}
        w="100%"
        h="100%"
        fallbackSrc={PlaceholderImage}
      />
      {children}
    </Box>
  );
};
