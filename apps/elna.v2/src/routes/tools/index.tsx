import { createFileRoute } from "@tanstack/react-router";
import { Tools } from "../../screens/tools";

export const Route = createFileRoute("/tools/")({
  component: Tools,
});
