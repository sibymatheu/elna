import { Box, Flex } from "@chakra-ui/react";
import { ChatList } from "./components/ChatList";
import { ChatInput } from "./components/Input";
import { ChatHeader } from "./components/Header";
import { ChatContext, type ChatContextProps } from "./context";
import { useGetImageById, useWalletState, useWizard } from "@core/shared";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { isLoadedOverIframe } from "@core/utils";
import type { IframeConfig } from "@core/types";
import { isFunction } from "lodash";

type ElnaChatWidgetProps = Omit<ChatContextProps, "chatId"> & {
  onReady?: (d: IframeConfig) => void;
};

export const ElnaChatWidget: React.FC<ElnaChatWidgetProps> = ({
  onReady,
  ...props
}) => {
  const { principalId } = useWalletState();
  const wrapper = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const [height, set] = useState<number>(0);
  const isEmbedded = isLoadedOverIframe();
  const { data } = useWizard(isEmbedded ? props.agentId : undefined);
  const { asset } = useGetImageById(data?.avatar);
  const chatId = useMemo(() => {
    if (principalId) {
      return `${principalId}-${props.agentId}`;
    }
    return undefined;
  }, [principalId, props.agentId]);
  const setHeight = () => {
    if (wrapper.current) {
      set(wrapper.current.getBoundingClientRect().height);
    }
  };
  useLayoutEffect(() => {
    setHeight();
  }, []);

  useEffect(() => {
    window.addEventListener("resize", setHeight);
    return () => {
      window.removeEventListener("resize", setHeight);
    };
  }, []);

  useEffect(() => {
    if (isEmbedded && data && asset) {
      if (isFunction(onReady)) {
        onReady({
          icon: asset.asset ?? "",
          name: data?.name ?? "",
        });
      }
    }
  }, [asset, data, isEmbedded, onReady]);

  const onChangeHandler = () => {
    if (wrapper.current && container.current) {
      container.current.scrollTop =
        wrapper.current.getBoundingClientRect().height;
    }
  };

  return (
    <ChatContext.Provider
      value={{
        ...props,
        chatId,
      }}
    >
      <Flex
        direction={"column"}
        w="100%"
        borderRadius={15}
        px={{ base: 0, md: 4 }}
      >
        <ChatHeader />
        <Flex flex={"auto"} position={"relative"}>
          <Box position={"absolute"} inset={0} overflow={"hidden"}>
            <Box
              position={"absolute"}
              inset={0}
              overflowY={"scroll"}
              right={"-15px"}
              py={5}
              ref={container}
            >
              <Box w="100%" minH={"100%"} ref={wrapper} data-item-box>
                <ChatList height={height} onChange={onChangeHandler} />
              </Box>
            </Box>
          </Box>
        </Flex>
        <Flex>
          <ChatInput />
        </Flex>
        <Flex
          fontSize={11}
          textAlign={"center"}
          w="100%"
          alignItems={"center"}
          justifyContent={"center"}
          opacity={0.3}
          mt={3}
        >
          AI agents may share inaccurate or offensive content that doesn't
          reflect Team ELNA's views.
        </Flex>
      </Flex>
    </ChatContext.Provider>
  );
};
