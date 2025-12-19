import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
// import { Agent } from "../../screens/agent";

const Agent = lazy(() =>
  import("../../screens/agent").then((mod) => ({
    default: mod.Agent,
  }))
);
export const Route = createFileRoute("/agent/$id")({
  component: Agent,
});
