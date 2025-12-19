import { createFileRoute } from "@tanstack/react-router";
import { lazy } from "react";

const AdminLayoutLazy = lazy(() =>
  import("../../components/AdminLayout").then((mod) => ({
    default: mod.AdminLayout,
  }))
);
export const Route = createFileRoute("/admin/_layout")({
  component: AdminLayoutLazy,
});
