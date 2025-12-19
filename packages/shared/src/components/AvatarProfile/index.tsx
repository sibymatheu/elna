import { Image, type ImageProps } from "@chakra-ui/react";
import Avatar from "../../assets/avatar.png";
export const AvatarProfile: React.FC<ImageProps> = (props) => {
  return <Image src={Avatar} {...props} />;
};
