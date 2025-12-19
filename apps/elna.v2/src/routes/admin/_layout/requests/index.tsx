import { createFileRoute } from "@tanstack/react-router";
import { ViewPendingRequest } from "../../../../screens/admin/requests";

export const Route = createFileRoute("/admin/_layout/requests/")({
  component: ViewPendingRequest,
});
