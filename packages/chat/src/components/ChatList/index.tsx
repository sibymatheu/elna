import { Flex } from "@chakra-ui/react";
import { ChatBubble } from "../ChatBubble";
import { useChat } from "../../hooks/useChat";
import { useChatConfig } from "../../hooks/useConfig";
import { useWalletState, useWizard } from "@core/shared";
import { useEffect } from "react";
import { isFunction } from "lodash";

export const ChatList: React.FC<{ height: number; onChange?: () => void }> = ({
  height,
  onChange,
}) => {
  const { chatId } = useChatConfig();
  const { data } = useWizard(useChatConfig().agentId);
  const {
    chat,
    greeting,
    updateGreeting,
    isFetching,
    reftchIncompletedQueries,
    resetLoading,
  } = useChat(chatId);
  const { isConnected } = useWalletState();
  const isGreetingLoading =
    (isConnected && !greeting) || (!isConnected && !data?.greeting);
  useEffect(() => {
    if (!greeting && data && data.greeting) {
      updateGreeting(data?.greeting);
    }
  }, [data, greeting, chatId, updateGreeting]);

  useEffect(() => {
    if (chatId) {
      reftchIncompletedQueries();
    }
    return () => {
      resetLoading();
    };
  }, [chatId]);

  useEffect(() => {
    if (isFunction(onChange)) {
      onChange();
    }
  }, [chat.chats, onChange]);
  return (
    <Flex
      direction={"column"}
      justifyContent={"flex-end"}
      w="100%"
      px={4}
      data-chat-list-holder
      minH={height}
      data-height
    >
      <ChatBubble
        agentName={data?.name ?? ""}
        isAgent={true}
        isLoading={isGreetingLoading}
        message={data?.greeting ?? ""}
      />

      {chat.chats?.map((chatItem) => {
        return (
          <ChatBubble
            agentName={chatItem.isAgent ? (data?.name ?? "") : ""}
            isAgent={chatItem.isAgent}
            isLoading={!1}
            message={chatItem.message}
            key={chatItem.id}
          />
        );
      })}

      {isFetching && (
        <ChatBubble
          agentName={data?.name ?? ""}
          isAgent={true}
          isLoading={!0}
          message={""}
        />
      )}
    </Flex>
  );
};
