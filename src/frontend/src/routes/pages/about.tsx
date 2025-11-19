import { createFileRoute } from "@tanstack/react-router";
import {About} from "../../components/Home/About";


export const Route = createFileRoute("/pages/about")({
  component: About,
});
