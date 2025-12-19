import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  useDisclosure,
} from "@chakra-ui/react";

import { useAgentConfig } from "../../hooks/useAgentConfig";
import { AgentKnoweldgeUpload, useAgentFiles } from "@core/shared";
import { AttachmentsList } from "./Attachments";

export const Knoweldge: React.FC = () => {
  const { onOpen, isOpen, onClose } = useDisclosure({ defaultIsOpen: !1 });
  const { id } = useAgentConfig();
  const { data: attachments, isLoading, refetch } = useAgentFiles(id);
  const onCloseModal = () => {
    refetch();
    onClose();
  };
  return (
    <Box w="100%">
      {isOpen && (
        <AgentKnoweldgeUpload isOpen={isOpen} onClose={onCloseModal} />
      )}
      <Box bg="theme.dark.100" p={5} borderRadius={15}>
        <Box w="100%">
          <Box fontWeight={"bold"} fontSize={16}>
            Add Webpage and Documents
          </Box>
          <Box opacity={0.6}>Train your agent with customized data.</Box>
        </Box>
        <Box w="100%" mt={5}>
          <Flex
            gap={5}
            borderBottom={"solid 1px"}
            borderBottomColor={"theme.dark.100"}
          >
            <Button variant={"light"} onClick={onOpen}>
              Add Documents
            </Button>
            <Button isDisabled variant={"light"}>
              Add webpage
            </Button>
          </Flex>
        </Box>
      </Box>
      <Box w="100%" mt={15}>
        <AttachmentsList isLoading={isLoading} attachments={attachments} />
      </Box>
      {!isLoading && !attachments.length && (
        <Box w="100%" mt={5}>
          <Alert status="info" borderRadius={15}>
            <AlertIcon />
            Upload documents or add webpage links to help your agent learn from
            custom content. This allows for more accurate, personalized, and
            relevant responses based on your unique materials.
          </Alert>
        </Box>
      )}
    </Box>
  );
};
