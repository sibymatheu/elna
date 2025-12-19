import {
  Flex,
  Icon,
  List,
  ListIcon,
  ListItem,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { ConfirmBox, useDeleteAttachments, useToast } from "@core/shared";

import { QueryKeys, ToastTypes, type FileAttachment } from "@core/types";
import { shortenPrincipalId } from "@core/utils";
import { MdDelete } from "react-icons/md";
import { useAgentConfig } from "../../hooks/useAgentConfig";
import { useQueryClient } from "@tanstack/react-query";

export const AttachmentsList: React.FC<{
  attachments: Array<FileAttachment>;
  isLoading: boolean;
}> = ({ attachments, isLoading }) => {
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultIsOpen: false });
  const { id } = useAgentConfig();
  const { mutateAsync: deleteFn } = useDeleteAttachments(id);
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const onConfirm = async () => {
    try {
      const res = await deleteFn();
      if (res) {
        queryClient.invalidateQueries({ queryKey: [QueryKeys.ATTACHMENTS] });
        onClose();
      }
    } catch {
      onClose();
      showToast({
        title: "Error",
        message: "Failed to delete attachments",
        type: ToastTypes.error,
      });
    }
  };
  return (
    <>
      <ConfirmBox
        title="Delete documents"
        message="This action will delete all the attachments"
        isOpen={isOpen}
        onClose={onClose}
        onConfirm={onConfirm}
      />
      <Flex fontWeight={"bold"} fontSize={20} position={"relative"}>
        Documents {attachments.length > 0 && <>({attachments.length})</>}
        {attachments.length > 0 && (
          <Flex
            boxSize={"25px"}
            position={"absolute"}
            right={2}
            top={0}
            bottom={0}
            cursor={"pointer"}
            alignItems={"center"}
            justifyContent={"center"}
            borderRadius={3}
            my="auto"
            transition={"all ease .2s"}
            opacity={0.5}
            fontSize={25}
            color={"white"}
            onClick={onOpen}
            _groupHover={{
              opacity: 1,
            }}
          >
            <Icon as={MdDelete} />
          </Flex>
        )}
      </Flex>
      <Flex mt={2}>
        {!isLoading && (
          <List spacing={3} fontSize={20} fontWeight={"400"} w="100%">
            {attachments.map((attachment) => {
              return (
                <ListItem
                  key={attachment.name}
                  _hover={{
                    opacity: 0.8,
                    bg: "theme.secondary",
                    cursor: "pointer",
                  }}
                  transition={"all ease .2s"}
                  width={"100%"}
                  position={"relative"}
                  data-group
                  p={2}
                  borderRadius={8}
                  title={attachment.name}
                >
                  <ListIcon as={attachment.icon} color={attachment.color} />
                  {shortenPrincipalId(attachment.name, 4, 6)}
                </ListItem>
              );
            })}
            {!attachments.length && (
              <Flex opacity={0.6} fontSize={15}>
                You haven’t added any files. Upload your documents to get
                started.
              </Flex>
            )}
          </List>
        )}
        {isLoading && (
          <Flex
            py={15}
            justifyContent={"center"}
            alignItems={"center"}
            w="100%"
          >
            <Spinner />
          </Flex>
        )}
      </Flex>
    </>
  );
};
