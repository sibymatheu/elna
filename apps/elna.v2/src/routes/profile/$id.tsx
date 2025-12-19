import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";
// import { ProfilePage } from "../../screens/profile";

const ProfilePage = lazy(() =>
  import("../../screens/profile").then((mod) => ({
    default: mod.ProfilePage,
  }))
);

export const Route = createFileRoute("/profile/$id")({
  component: ProfilePage,
});
