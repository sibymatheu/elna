import { chakra, Icon, SkeletonText } from "@chakra-ui/react";
import { MdOutlineContentCopy } from "react-icons/md";
import { IoIosCopy } from "react-icons/io";
import { usePrincipalId } from "../../hooks";
type ClipboardTextProps = {
  content?: string;
  children: string;
};
export const ClipboardText: React.FC<ClipboardTextProps> = ({
  content,
  children,
}) => {
  const { onCopy, hasCopied } = usePrincipalId(content || children);
  return (
    <SkeletonText minW={20} isLoaded={!!children} noOfLines={1}>
      <chakra.span
        onClick={onCopy}
        cursor={"pointer"}
        display={"inline-flex"}
        alignItems={"center"}
      >
        {children}
        <Icon as={hasCopied ? IoIosCopy : MdOutlineContentCopy} ml={2} />
      </chakra.span>
    </SkeletonText>
  );
};
