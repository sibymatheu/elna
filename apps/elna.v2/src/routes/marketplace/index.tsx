import { createFileRoute } from "@tanstack/react-router";
// import { AgentMarketplace } from "../../screens/marketplace";
import { lazy } from "react";

const AgentMarketplace = lazy(() =>
  import("../../screens/marketplace").then((mod) => ({
    default: mod.AgentMarketplace,
  }))
);

export const Route = createFileRoute("/marketplace/")({
  component: AgentMarketplace,
});
