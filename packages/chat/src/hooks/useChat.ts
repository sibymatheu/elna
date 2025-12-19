import { useAtom } from "jotai";
import { ChatState } from "../state/chat";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { Chat } from "@core/types";
import { useCreatingQuestionEmbedding } from "./useQuestionEmbedding";
import { getRagCanister, RagIdl } from "@core/canisters";
import { v4 as uuidv4 } from "uuid";
import { useChatConfig } from "./useConfig";
import { convertToMotokoOptional } from "@core/utils";
import {
  useWalletState,
  useWizardStatUpdate,
  AnalyticsType,
} from "@core/shared";

export const useChat = (id: string | undefined) => {
  const [chats, setter] = useAtom(ChatState);
  const { isConnected } = useWalletState();
  const { mutate } = useCreatingQuestionEmbedding();
  const { agentId } = useChatConfig();
  const { mutate: updateStat } = useWizardStatUpdate(agentId);
  const ragCanister = useRef<RagIdl._SERVICE>(null);
  const chat = useMemo(() => {
    if (id && chats && Object.prototype.hasOwnProperty.call(chats, id)) {
      return chats[id] as Chat.AgentConfig;
    }
    return {} as Chat.AgentConfig;
  }, [chats, id]);
  const loadRagCanister = async () => {
    const obj = await getRagCanister(!1);
    if (obj) {
      ragCanister.current = obj;
    }
  };

  useEffect(() => {
    if (isConnected && !ragCanister.current) {
      loadRagCanister();
    }
  }, [isConnected]);

  const updateGreeting = useCallback(
    (greeting: string) => {
      if (id) {
        setter((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            greeting,
          },
        }));
      }
    },
    [id, setter]
  );

  const compose = (
    message: string | undefined,
    isAgent: boolean,
    id?: string
  ) => {
    const messageId = !id ? uuidv4() : id;
    return {
      id: messageId,
      isAgent,
      message,
      time: new Date().getTime(),
    } as Chat.Chat;
  };

  const addMessage = useCallback(
    (message: string, isAgent: boolean = false, uuid?: string) => {
      if (id) {
        setter((prev) => ({
          ...prev,

          [id]: {
            ...prev[id],
            chats: [...(prev[id].chats ?? []), compose(message, isAgent, uuid)],
            status: !isAgent ? Chat.ChatStatus.loading : Chat.ChatStatus.idle,
          },
        }));
      }
    },
    [id, setter]
  );

  const executeQuery = useCallback(
    (query: string) => {
      mutate(query, {
        onSuccess: async (data) => {
          const embeddings = data.data.body.vectors;

          if (!ragCanister.current) {
            ragCanister.current = await getRagCanister(!1);
          }

          if (ragCanister.current) {
            try {
              const id = uuidv4();
              const replay = await ragCanister.current.chat(
                agentId,
                query,
                convertToMotokoOptional(embeddings),
                id,
                !1
              );
              const message = replay?.Ok?.body?.response ?? "";
              if (message) {
                updateStat(AnalyticsType.message);
                addMessage(message, !0, id);
              }
            } catch {
              console.log("Err");
            }
          }
        },
      });
    },
    [addMessage, agentId, mutate]
  );

  const send = useCallback(
    async (message: string) => {
      if (!message) return;
      addMessage(message, !1);
      executeQuery(message);
    },
    [addMessage, executeQuery]
  );

  useEffect(() => {
    if (id && !chats[id]) {
      setter((prev) => ({
        ...prev,
        [id]: {
          greeting: "",
          chats: [],
          status: Chat.ChatStatus.idle,
        },
      }));
    }
  }, [id, chats, setter]);
  const isRefetchRequested = useRef<number>(-1);
  const reftchIncompletedQueries = useCallback(() => {
    if (id && chat && chat.chats) {
      const lastMessage = chat.chats[chat.chats.length - 1];

      if (
        lastMessage &&
        !lastMessage.isAgent &&
        isRefetchRequested.current === -1
      ) {
        executeQuery(lastMessage.message);
        setter((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            status: Chat.ChatStatus.loading,
          },
        }));
        isRefetchRequested.current = 0;
      }
    }
  }, [id, chat, executeQuery, setter]);

  const resetLoading = useCallback(() => {
    if (id) {
      setter((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          status: Chat.ChatStatus.idle,
        },
      }));
    }
  }, [id, setter]);

  return {
    greeting: chat?.greeting ?? !1,
    updateGreeting,
    chat,
    addMessage,
    send,
    isFetching: chat.status === Chat.ChatStatus.loading,
    reftchIncompletedQueries,
    resetLoading,
  };
};
