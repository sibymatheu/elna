import { Flex } from "@chakra-ui/react";
import { useParams } from "@tanstack/react-router";
import { ElnaChatWidget } from "@widget/chat";

import { ChatSidebar } from "../../components/ChatSidebar";
export const ChatScreen: React.FC = () => {
  const { id } = useParams({ from: "/chat/$id" });
  return (
    <Flex w="100%">
      <Flex flex={"auto"} position={"relative"} justifyContent={"center"}>
        <Flex maxW={550} w="100%" data-chat-container>
          <ElnaChatWidget agentId={id} pickColor={true} isEmbedded={false} />
        </Flex>
      </Flex>
      <Flex
        flex={"auto"}
        direction={"column"}
        p={5}
        borderRadius={15}
        maxW={300}
        position={"relative"}
        display={{ base: "none", md: "flex" }}
      >
        <ChatSidebar />
      </Flex>
    </Flex>
  );
};
