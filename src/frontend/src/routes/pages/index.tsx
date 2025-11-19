import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "../../components/Home/LandingPage";


export const Route = createFileRoute("/pages/")({
  component: LandingPage,
});
