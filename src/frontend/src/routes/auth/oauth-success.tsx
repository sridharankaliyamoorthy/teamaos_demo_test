import { createFileRoute } from "@tanstack/react-router";
import OAuthSuccess from "../../components/Common/OAuthSuccess.tsx";

export const Route = createFileRoute("/auth/oauth-success")({
    component: OAuthSuccess,
});
