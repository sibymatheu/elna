import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
// import { Tool } from "../../screens/tool";

const Tool = lazy(() =>
  import("../../screens/tool").then((mod) => ({
    default: mod.Tool,
  }))
);
export const Route = createFileRoute("/tool/$id")({
  component: Tool,
});
