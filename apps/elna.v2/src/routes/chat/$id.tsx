import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
// import { ChatScreen } from '../../screens/chat';
const ChatScreen = lazy(() =>
  import("../../screens/chat").then((mod) => ({
    default: mod.ChatScreen,
  }))
);
export const Route = createFileRoute("/chat/$id")({
  component: ChatScreen,
});
