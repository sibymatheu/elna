import { atomWithStorage } from "jotai/utils";
import { Chat } from "@core/types";

export const ChatState = atomWithStorage<Chat.Chats>(
  "chat_state",
  {},
  {
    getItem: (key) => {
      const stored = sessionStorage.getItem(key);
      return stored ? JSON.parse(stored) : {};
    },
    setItem: (key, value) => {
      sessionStorage.setItem(key, JSON.stringify(value));
    },
    removeItem: (key) => {
      sessionStorage.removeItem(key);
    },
  }
);
