import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  type ModalProps,
} from "@chakra-ui/react";
import { Uploader } from "./Uploader";

type AentKnoweldgeUploadProps = Omit<ModalProps, "children"> & {};
export const AgentKnoweldgeUpload: React.FC<AentKnoweldgeUploadProps> = ({
  ...props
}) => {
  return (
    <Modal isCentered {...props}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Upload documents</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Uploader onComplete={props.onClose} />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
