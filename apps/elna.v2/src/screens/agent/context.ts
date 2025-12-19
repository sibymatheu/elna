import React from "react";

export const IntegrationContext = React.createContext<{ token: string }>({
  token: "",
});
