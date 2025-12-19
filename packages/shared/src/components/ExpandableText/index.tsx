import { Box, useDisclosure } from "@chakra-ui/react";

import { useMemo } from "react";
type ExapndableTextProps = {
  text: string;
  maxLength?: number;
};
export const ExapndableText: React.FC<ExapndableTextProps> = ({
  text,
  maxLength = 200,
}) => {
  const { isOpen, onToggle } = useDisclosure();
  const textToShow: string = useMemo(() => {
    if (!text) return text;
    if (!isOpen && text.length > maxLength) {
      return `${text.slice(0, maxLength)}...`;
    }
    return text;
  }, [isOpen, maxLength, text]);

  return (
    <Box w="100%">
      <Box onClick={onToggle} cursor={text.length > maxLength ? "pointer" : ""}>
        {textToShow}
      </Box>
    </Box>
  );
};
