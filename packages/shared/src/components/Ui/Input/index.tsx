import { Input, type InputProps } from "@chakra-ui/react";

type InputTextProps = {} & InputProps;
export const InputText: React.FC<InputTextProps> = ({ ...props }) => {
  return <Input {...props} />;
};
