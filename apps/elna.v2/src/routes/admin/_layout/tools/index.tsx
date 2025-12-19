import { createFileRoute } from "@tanstack/react-router";
import { ToolsRequest } from "../../../../screens/admin/tools";

export const Route = createFileRoute("/admin/_layout/tools/")({
  component: ToolsRequest,
});
