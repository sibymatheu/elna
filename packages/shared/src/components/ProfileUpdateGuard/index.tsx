import {
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Image,
  Button,
} from "@chakra-ui/react";
import Icon from "../../assets/iconProfile.png";
import { Link as TanstackLink } from "@tanstack/react-router";
export const ProfileUpdateGuard: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  return (
    <Modal isCentered isOpen onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader textAlign={"center"}>Complete your profile</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Flex direction={"column"}>
            <Flex justifyContent={"center"}>
              <Image w={150} src={Icon} alt="Update profile" />
            </Flex>
            <Flex
              justifyContent={"center"}
              alignItems={"center"}
              textAlign={"center"}
              opacity={0.6}
              mt={5}
            >
              Oops! It seems you have not completed your profile. To create
              agents, Please complete your profile.
            </Flex>
            <Flex justifyContent={"center"} alignItems={"center"} py={5}>
              <Button onClick={onClose} as={TanstackLink} to="/profile/me">
                Update Profile
              </Button>
            </Flex>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
