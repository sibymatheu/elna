export namespace Chat {
  export enum ChatStatus {
    "idle",
    "loading",
  }

  export type Chat = {
    message: string;
    id: string;
    isAgent: boolean;
    time: number;
  };
  export type AgentConfig = {
    status: ChatStatus;
    chats: Chat[];
    greeting: string;
  };
  export type Chats = { [chatId: string]: AgentConfig };
}
