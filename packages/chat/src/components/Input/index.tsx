import React, { useEffect, useRef, useState } from "react";
import { Box, Flex } from "@chakra-ui/react";

import { IoSend } from "react-icons/io5";
import { useWalletState } from "@core/shared";
import { useChatConfig } from "../../hooks/useConfig";
import { useChat } from "../../hooks/useChat";
export const ChatInput: React.FC = () => {
  const [query, setQuery] = useState("");
  const { isConnected, openModal } = useWalletState();
  const input = useRef<HTMLDivElement>(null);

  const [guestQuery, setGuestQuery] = useState<string>("");
  const { chatId } = useChatConfig();
  const { send, isFetching } = useChat(chatId);
  const onPaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const textContent = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, textContent);
  };
  const onInputHandler = (e: React.FormEvent<HTMLDivElement>) => {
    const q = e.currentTarget.innerText ?? "";
    const isEmpty = (e.currentTarget.innerHTML ?? "").trim() === "<br>"; //Chrome
    setQuery(q && q.length > 0 && !isEmpty ? q : "");
  };

  const clearContent = () => {
    if (input.current) {
      setQuery("");
      input.current.innerText = "";
    }
  };

  const submit = () => {
    if (!isConnected) {
      return openModal();
    }
    if (isFetching) {
      return;
    }
    send(query);
    clearContent();
  };
  const onSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  const onKeyDownHandler = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key.toLowerCase() === "enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  useEffect(() => {
    if (guestQuery) {
      setGuestQuery("");
    }
  }, [query]);

  useEffect(() => {
    if (input.current) {
      input.current.focus();
    }
  }, []);

  return (
    <Box as="form" display="block" w="100%" onSubmit={onSubmitHandler}>
      <Box
        p={2}
        bg="theme.secondary"
        w="100%"
        borderRadius={15}
        border={"solid 1px"}
        borderColor={"#212121"}
        fontSize={15}
        pr={0}
        position={"relative"}
      >
        <Box position={"relative"} m={4} mr={0} pr="50px">
          <Box
            contentEditable="true"
            outline={"none"}
            onPaste={onPaste}
            onInput={onInputHandler}
            position={"relative"}
            zIndex={2}
            tabIndex={1}
            ref={input}
            maxH={200}
            overflowY={"auto"}
            onKeyDown={onKeyDownHandler}
            autoFocus
          ></Box>
          {!query.length && (
            <Box position={"absolute"} inset={0} opacity={0.3}>
              Ask anything to your agent
            </Box>
          )}
        </Box>
        <Flex
          borderRadius={"5px"}
          position={"absolute"}
          right={2}
          top={0}
          bottom={0}
          zIndex={5}
          w="40px"
          transition={"all ease .2s"}
          bg="transparent !important"
          alignItems={"center"}
          justifyContent={"center"}
          cursor={"pointer"}
          fontSize={22}
          _hover={{
            opacity: 0.5,
          }}
          as="button"
          type="submit"
        >
          <IoSend />
        </Flex>
      </Box>
    </Box>
  );
};
