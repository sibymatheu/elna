import {
  Box,
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { isFunction } from "lodash";

type ConfirmBoxProps = {
  onConfirm?: () => void;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  onCancel?: () => void;
};
export const ConfirmBox: React.FC<ConfirmBoxProps> = ({
  title,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  onConfirm,
  onClose,
  message,
  isOpen,
  onCancel,
}) => {
  const { isOpen: isLoading, onOpen } = useDisclosure();
  const onClickCancel = () => {
    if (isFunction(onCancel)) {
      onCancel();
    } else {
      onClose();
    }
  };
  const onConfirmClick = () => {
    if (!isLoading && isFunction(onConfirm)) {
      onOpen();
      onConfirm();
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>{message && <Box>{message}</Box>}</ModalBody>
        <ModalFooter>
          <Button bg="red.500 !important" mr={3} onClick={onClickCancel}>
            {cancelLabel}
          </Button>
          <Button onClick={onConfirmClick}>
            {!isLoading ? confirmLabel : <Spinner />}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
