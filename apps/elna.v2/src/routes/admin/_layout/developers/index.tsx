import { createFileRoute } from "@tanstack/react-router";
import { ViewDevelopers } from "../../../../screens/admin/developers";

export const Route = createFileRoute("/admin/_layout/developers/")({
  component: ViewDevelopers,
});
