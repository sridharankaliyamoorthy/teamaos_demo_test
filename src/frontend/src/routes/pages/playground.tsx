import { createFileRoute } from "@tanstack/react-router";
import MCPPlaygroundPage from "../../components/Home/PlaygroundPage";



export const Route = createFileRoute("/pages/playground")({
  component: MCPPlaygroundPage,
});
