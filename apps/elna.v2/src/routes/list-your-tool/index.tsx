import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
// import { ListYourTool } from "../../screens/list-your-tool";

const ListYourTool = lazy(() =>
  import("../../screens/list-your-tool").then((mod) => ({
    default: mod.ListYourTool,
  }))
);
export const Route = createFileRoute("/list-your-tool/")({
  component: ListYourTool,
});
