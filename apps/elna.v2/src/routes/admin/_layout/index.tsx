import { createFileRoute } from "@tanstack/react-router";
import { ViewAllAgents } from "../../../screens/admin/agents";

export const Route = createFileRoute("/admin/_layout/")({
  component: ViewAllAgents,
});
