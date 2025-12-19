import {
  Button,
  Flex,
  IconButton,
  Link,
  useDisclosure,
} from "@chakra-ui/react";
import { RiTwitterXLine } from "react-icons/ri";
import { LiaTelegram } from "react-icons/lia";
import { IoCodeSlashOutline } from "react-icons/io5";
import { useWizard, WidgetBuilder } from "@core/shared";

const EmbeddButton: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultIsOpen: false });
  return (
    <>
      <Button
        leftIcon={<IoCodeSlashOutline />}
        variant={"secondary"}
        size={"sm"}
        onClick={onOpen}
      >
        Embed
      </Button>
      <WidgetBuilder isOpen={isOpen} onClose={onClose} />
    </>
  );
};
export const AgentShare: React.FC<{ agentId: string }> = ({ agentId }) => {
  const { data } = useWizard(agentId);
  return (
    <Flex direction={"row"} gap={1}>
      <IconButton
        aria-label="Twitter"
        variant={"secondary"}
        size={"sm"}
        icon={<RiTwitterXLine />}
        as={Link}
        href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${data?.name}&hashtags=elna.ai,${data?.name}&via=elna.ai`}
        target="_blank"
      />
      <IconButton
        aria-label="Telegram"
        icon={<LiaTelegram />}
        variant={"secondary"}
        size={"sm"}
        as={Link}
        href={`https://t.me/share/url?url=${window.location.href}&text=${data?.name}`}
        target="_blank"
      />
      <EmbeddButton />
    </Flex>
  );
};
