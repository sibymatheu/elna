import { createFileRoute } from "@tanstack/react-router";
import { WhiteListedUsers } from "../../../../screens/admin/users";

export const Route = createFileRoute("/admin/_layout/white-listed-users/")({
  component: WhiteListedUsers,
});
