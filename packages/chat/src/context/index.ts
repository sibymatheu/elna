import { createContext } from "react";
export type ChatContextProps = {
  agentId: string;
  pickColor: boolean;
  chatId: string | undefined;
  isEmbedded: boolean;
};
export const ChatContext = createContext<ChatContextProps>({
  agentId: "",
  pickColor: false,
  chatId: undefined,
  isEmbedded: false,
});
