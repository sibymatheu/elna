import { Image, type ImageProps } from "@chakra-ui/react";
import ToolImage from "../../assets/no-tool.png";
export const ToolBg: React.FC<ImageProps & { src: string }> = (props) => {
  return <Image {...props} fallbackSrc={ToolImage} />;
};
