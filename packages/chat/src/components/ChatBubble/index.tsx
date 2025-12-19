import { Flex, Fade } from "@chakra-ui/react";
import { createShortName } from "@core/utils";
import { ChatSpinner } from "./Spinner";
type ChatBubbleProps = {
  message: string;
  isAgent: boolean;
  agentName: string;
  isLoading?: boolean;
};

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  isAgent,
  message,
  agentName,
  isLoading,
}) => {
  return (
    <Flex
      mb={5}
      justifyContent={isAgent ? "flex-start" : "flex-end"}
      w="100%"
      position={"relative"}
      pl={isAgent ? "50px" : 0}
      pr={!isAgent ? "50px" : 0}
    >
      <Flex
        boxSize={"40px"}
        borderRadius={"50%"}
        bg={isAgent ? "theme.secondary" : "#3f3f3f"}
        alignItems={"center"}
        justifyContent={"center"}
        fontSize={12}
        userSelect={"none"}
        order={isAgent ? 0 : 1}
        fontWeight={"bold"}
        position={"absolute"}
        left={isAgent ? 0 : ""}
        right={!isAgent ? 0 : ""}
      >
        {isAgent ? createShortName(agentName) : "U"}
      </Flex>

      <Flex
        bg={isAgent ? "theme.secondary" : "#3f3f3f"}
        p={"9px"}
        px={5}
        borderRadius={10}
        color={isAgent ? "#b3b3b3" : "#b3b3b3"}
        display={"flex"}
        maxW={{ base: "90%", md: "70%" }}
        whiteSpace={"pre-wrap"}
        wordBreak={"break-all"}
        as={Fade}
        delay={0.1}
        in={true}
        fontSize={13}
      >
        {!isLoading ? (message ?? "") : <ChatSpinner />}
      </Flex>
    </Flex>
  );
};
