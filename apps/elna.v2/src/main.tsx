import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import * as ReactDOM from "react-dom/client";

import { ChakraProvider } from "@chakra-ui/react";
import { AppTheme } from "@core/theme";

import { RouterProvider, createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";
import { DevTools } from "jotai-devtools";
import "jotai-devtools/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PageNotFound } from "@core/shared";

export const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  defaultNotFoundComponent: PageNotFound,
});

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <StrictMode>
    <DevTools />
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ChakraProvider theme={AppTheme}>
          <RouterProvider router={router} />
        </ChakraProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
