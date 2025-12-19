import { chakra, Flex, Icon } from "@chakra-ui/react";
import {
  formatFileSize,
  getFileExtension,
  shortenPrincipalId,
} from "@core/utils";
import { MdDelete } from "react-icons/md";
import { FILE_PREVIEW, type Extensions } from "../../const/attachments";
import isFunction from "lodash/isFunction";

export const FilePreview: React.FC<{
  file: File;
  index: number;
  onDelete?: (i: number) => void;
  isUploading: boolean;
}> = ({ file, index, onDelete, isUploading }) => {
  const ext = getFileExtension(file.name) as Extensions;
  const config = Object.prototype.hasOwnProperty.call(FILE_PREVIEW, ext)
    ? FILE_PREVIEW[ext]
    : FILE_PREVIEW.unknown;

  const onClickHandler = () => {
    if (isFunction(onDelete)) {
      onDelete(index);
    }
  };
  return (
    <Flex alignItems={"center"} fontSize={15} py={1} mb={2}>
      <Flex w="100%" direction={"row"} justifyContent={"space-between"}>
        <Flex alignItems={"center"}>
          <Icon as={config.icon} color={config.color} mr={2} fontSize={15} />
          {shortenPrincipalId(file.name, 6, 6)}
        </Flex>
        <Flex alignItems={"center"}>
          <chakra.span fontSize={12}>{formatFileSize(file.size)}</chakra.span>

          {!isUploading && (
            <Icon
              ml={3}
              as={MdDelete}
              cursor={"pointer"}
              opacity={0.2}
              fontSize={22}
              onClick={onClickHandler}
              _hover={{
                opacity: 1,
              }}
            />
          )}
        </Flex>
      </Flex>
    </Flex>
  );
};
