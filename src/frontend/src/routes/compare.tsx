import { createFileRoute } from "@tanstack/react-router";
import { ComparePage } from "../pages/Compare";

export const Route = createFileRoute("/compare")({
  component: ComparePage,
});

