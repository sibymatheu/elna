import React from "react";

export const ProfileContext = React.createContext<{
  isOwner: boolean;
  principalId: string;
}>({
  isOwner: false,
  principalId: "",
});
