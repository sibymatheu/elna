import { useContext } from "react";
import { ChatContext } from "../context";
export const useChatConfig = () => {
  return useContext(ChatContext);
};
