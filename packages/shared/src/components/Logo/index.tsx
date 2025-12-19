import { Image, type ImageProps } from "@chakra-ui/react";
import LogoQuare from "../../assets/logo.square.svg";
import LogoFull from "../../assets/logo.svg";
export const Logo: React.FC<{ type: "square" | "full" } & ImageProps> = ({
  type,
  ...props
}) => {
  return (
    <Image
      src={type === "full" ? LogoFull : LogoQuare}
      alt="Elna.ai"
      {...props}
    />
  );
};
