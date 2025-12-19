import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import * as ReactDOM from "react-dom/client";

import { Box, ChakraProvider } from "@chakra-ui/react";
import { AppTheme } from "@core/theme";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WidgetLauncher } from "./app";
import { SelectWallet } from "@core/shared";

export const queryClient = new QueryClient();

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ChakraProvider theme={AppTheme}>
          <Box w="100%" h="100vh" display={"flex"}>
            <WidgetLauncher />
            <SelectWallet />
          </Box>
        </ChakraProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
